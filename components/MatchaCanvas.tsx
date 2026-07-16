"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface MatchaCanvasProps {
  progress: MotionValue<number>;
}

export default function MatchaCanvas({ progress }: MatchaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = 120;
    const loadedImages: HTMLImageElement[] = [];

    // Optimization: Check if unmounted
    let isMounted = true;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.webp`;
      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;
        setLoadingProgress(loadedCount / totalFrames);
        if (loadedCount === totalFrames) {
          imagesRef.current = loadedImages;
          setLoaded(true);
        }
      };
      // Keep reference to avoid garbage collection before loading
      loadedImages[i] = img;
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const drawFrame = (frameIndex: number) => {
    if (!canvasRef.current || !imagesRef.current[frameIndex]) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    const canvas = canvasRef.current;

    // Use cover fit logic to ensure NO black bars
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      // Image is wider than canvas -> match height, crop sides
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    } else {
      // Image is taller than canvas -> match width, crop top/bottom
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    // Clear and draw
    // Using pure black background as per requirements (#000000)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(progress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(119, Math.max(0, Math.floor(latest * 120)));
    drawFrame(frameIndex);
  });

  // Handle Resize and initial draw
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      if (loaded) {
        const latest = progress.get();
        const frameIndex = Math.min(119, Math.max(0, Math.floor(latest * 120)));
        // Use requestAnimationFrame for smooth resize drawing
        requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener("resize", handleResize);
    
    // Initial draw once loaded
    if (loaded) {
      handleResize();
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [loaded, progress]);

  return (
    <>
      {!loaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
          <div className="w-48 h-px bg-white/20 mb-4 overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300 ease-out"
              style={{ width: `${loadingProgress * 100}%` }}
            />
          </div>
          <p className="text-xs text-white/40 uppercase tracking-[0.2em]">
            Extracting Fluid Dynamics
          </p>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />
    </>
  );
}
