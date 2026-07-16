"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";
import MatchaCanvas from "@/components/MatchaCanvas";

// --- Components for Beats ---

interface BeatProps {
  progress: MotionValue<number>;
  start: number;
  end: number;
  title: string;
  subtitle: string;
  align: "center" | "left" | "right";
  isCTA?: boolean;
}

function TextBeat({ progress, start, end, title, subtitle, align, isCTA }: BeatProps) {
  // Fade in over 5% of scroll, stay visible, fade out over 5% of scroll
  const opacity = useTransform(progress, [start, start + 0.05, end - 0.05, end], [0, 1, 1, 0]);
  
  // Subtle vertical motion: 20px -> 0 -> 0 -> -20px
  const y = useTransform(progress, [start, start + 0.05, end - 0.05, end], [20, 0, 0, -20]);

  let alignClass = "items-center text-center justify-center";
  if (align === "left") alignClass = "items-start text-left justify-center pl-8 md:pl-24";
  if (align === "right") alignClass = "items-end text-right justify-center pr-8 md:pr-24";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col pointer-events-none z-10 ${alignClass}`}
    >
      <div className="max-w-4xl pointer-events-auto">
        <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter text-white/90 mb-6 drop-shadow-2xl">
          {title}
        </h2>
        <p className="text-lg md:text-2xl text-white/60 font-light tracking-wide max-w-2xl drop-shadow-xl">
          {subtitle}
        </p>
        {isCTA && (
          <button className="mt-12 px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white font-medium tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95">
            Order Now
          </button>
        )}
      </div>
    </motion.div>
  );
}

// --- Post-Animation Sections ---

function ProductDetails() {
  const features = [
    {
      title: "Ceremonial Grade",
      desc: "Sourced directly from Uji, Japan. First harvest leaves meticulously stone-ground to preserve the intense umami flavor and vibrant emerald hue."
    },
    {
      title: "Creamy Oat Milk",
      desc: "A bespoke, dairy-free blend optimized for micro-foam and silky texture. It amplifies the matcha without masking its delicate notes."
    },
    {
      title: "Crystal Clear Ice",
      desc: "Slow-melting, pure hydration. Crafted to chill the beverage instantly without diluting the complex flavor profile."
    }
  ];

  return (
    <section className="py-32 px-8 md:px-24 bg-black text-white relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20"
        >
          <h3 className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">The Ingredients</h3>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 max-w-3xl">
            Uncompromising quality in every drop.
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: "easeOut" }}
              className="p-8 border border-white/10 rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <h4 className="text-2xl font-medium mb-4 text-white/90">{f.title}</h4>
              <p className="text-white/50 leading-relaxed font-light">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-32 px-8 md:px-24 bg-[#050505] text-white relative z-20 border-t border-white/5">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-medium tracking-tight text-white/80 leading-tight mb-12">
            &quot;A masterclass in modern refreshment. The perfect balance of earthy notes and silky smoothness.&quot;
          </h2>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-px bg-white/20 mb-4" />
            <p className="text-sm uppercase tracking-widest text-white/50">The Daily Brew</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pt-32 pb-12 px-8 md:px-24 bg-black text-white relative z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white/90 mb-8">
            Ready to taste?
          </h2>
          <button className="px-12 py-5 bg-white text-black rounded-full font-semibold tracking-widest uppercase hover:scale-105 transition-transform duration-300">
            Shop Royal Matcha
          </button>
        </motion.div>
        
        <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/40 tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Royal Matcha</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Main Page ---

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // "Scroll to Explore" indicator fades out by 10%
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  return (
    <main className="bg-black relative min-h-screen">
      {/* 400vh wrapper for scroll duration */}
      <div ref={containerRef} className="h-[400vh] relative">
        {/* Sticky container for the canvas and text overlays */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          
          <MatchaCanvas progress={smoothProgress} />

          {/* Text Overlays (Beats) */}
          <TextBeat 
            progress={smoothProgress} 
            start={0.0} 
            end={0.2} 
            title="ROYAL MATCHA" 
            subtitle="Experience the perfect fusion of ceremonial grade matcha and creamy oat milk." 
            align="center" 
          />
          <TextBeat 
            progress={smoothProgress} 
            start={0.25} 
            end={0.45} 
            title="DYNAMIC POUR" 
            subtitle="Every drop is an explosion of flavor." 
            align="left" 
          />
          <TextBeat 
            progress={smoothProgress} 
            start={0.5} 
            end={0.7} 
            title="DECONSTRUCTED PERFECTION" 
            subtitle="Multi-faceted clear ice and fine matcha powder suspended in time." 
            align="right" 
          />
          <TextBeat 
            progress={smoothProgress} 
            start={0.75} 
            end={0.95} 
            title="TASTE THE ART" 
            subtitle="Elevate your daily ritual." 
            align="center" 
            isCTA={true}
          />

          {/* Scroll Indicator */}
          <motion.div 
            style={{ opacity: scrollIndicatorOpacity }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none"
          >
            <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold">Scroll to Explore</p>
            <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>

        </div>
      </div>

      {/* Post-Animation Sections */}
      <ProductDetails />
      <Testimonials />
      <Footer />
      
    </main>
  );
}
