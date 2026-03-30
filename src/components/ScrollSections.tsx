"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function ScrollSections({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  
  // Section 1: Hero (0-15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.1, 0.15], [1, 1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);
  const heroDisplay = useTransform(scrollYProgress, (p) => p > 0.16 ? "none" : "flex");

  // Section 2: Engineering (15-40%)
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [50, 0, 0, -50]);
  const engDisplay = useTransform(scrollYProgress, (p) => (p < 0.14 || p > 0.41) ? "none" : "flex");

  // Section 3: Performance (40-65%)
  const perfOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const perfY = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [50, 0, 0, -50]);
  const perfDisplay = useTransform(scrollYProgress, (p) => (p < 0.39 || p > 0.66) ? "none" : "flex");

  // Section 4: Tactility (65-85%)
  const tactOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const tactY = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [50, 0, 0, -50]);
  const tactDisplay = useTransform(scrollYProgress, (p) => (p < 0.64 || p > 0.86) ? "none" : "flex");

  // Section 5: CTA (85-100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.9, 1], [50, 0, 0]);
  const ctaDisplay = useTransform(scrollYProgress, (p) => p < 0.84 ? "none" : "flex");

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
      
      {/* 1. Hero */}
      <motion.div 
        style={{ opacity: heroOpacity, y: heroY, display: heroDisplay }}
        className="absolute inset-0 flex flex-col items-center justify-start pt-32 md:pt-36 text-center px-6"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 z-10 drop-shadow-xl">
          Wooting 80HE <br />
          <span className="text-transparent bg-clip-text bg-gradient-accent">TenZ Takeover</span>
        </h1>
        <p className="text-2xl md:text-3xl text-white/90 mb-3 font-medium drop-shadow-xl z-10">Precision, perfected.</p>
        <p className="text-xl text-white/60 max-w-xl mx-auto drop-shadow-lg z-10">Analog performance, re-engineered for competitive dominance.</p>
      </motion.div>

      {/* 2. Engineering */}
      <motion.div 
        style={{ opacity: engOpacity, y: engY, display: engDisplay }}
        className="absolute inset-0 flex flex-col items-start justify-center text-left px-10 md:px-32 w-full md:w-1/2"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
          Engineered for <br /><span className="text-accent-secondary">absolute control.</span>
        </h2>
        <p className="text-xl text-white/60 mb-2">Hall Effect switches redefine precision and responsiveness.</p>
        <p className="text-xl text-white/60">Every keystroke is measured, tuned, and perfected.</p>
      </motion.div>

      {/* 3. Performance */}
      <motion.div 
        style={{ opacity: perfOpacity, y: perfY, display: perfDisplay }}
        className="absolute inset-0 flex flex-col items-end justify-center text-right px-10 md:px-32 ml-auto w-full md:w-1/2"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
          Analog input, <br /><span className="text-accent-primary">unmatched speed.</span>
        </h2>
        <p className="text-xl text-white/60 mb-2">Rapid Trigger eliminates latency.</p>
        <p className="text-xl text-white/60 mb-2">Every movement responds in real time.</p>
        <p className="text-xl text-white/60">Built for esports-level performance.</p>
      </motion.div>

      {/* 4. Tactility */}
      <motion.div 
        style={{ opacity: tactOpacity, y: tactY, display: tactDisplay }}
        className="absolute inset-0 flex flex-col items-start justify-start pt-32 text-left px-10 md:px-32 w-full md:w-1/2"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6 drop-shadow-xl text-white">
          Feel every <span className="text-accent-secondary">input.</span>
        </h2>
        <p className="text-xl text-white/90 mb-2 drop-shadow-md">Adjustable actuation, per key.</p>
        <p className="text-xl text-white/90 drop-shadow-md">From feather-light taps to deliberate presses.</p>
      </motion.div>

      {/* 5. CTA + Buttons */}
      <motion.div 
        style={{ opacity: ctaOpacity, y: ctaY, display: ctaDisplay }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-24 text-center px-6 pointer-events-auto"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8 z-10 drop-shadow-xl text-white">
          Play faster. <br className="md:hidden" />React instantly.
        </h2>
        <div className="flex flex-col sm:flex-row gap-6 items-center z-20">
          <button className="bg-white text-black font-bold text-lg px-8 py-4 rounded-full hover:bg-white/90 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] pointer-events-auto cursor-pointer">
            Experience Wooting 80HE
          </button>
          <button className="text-white hover:text-white/80 font-medium text-lg px-8 py-4 transition-colors pointer-events-auto cursor-pointer">
            See full specs
          </button>
        </div>
      </motion.div>

    </div>
  );
}
