"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import CanvasSequence from "@/components/CanvasSequence";
import ScrollSections from "@/components/ScrollSections";

export default function ScrollContainer() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll over the 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <>
      <div ref={containerRef} className="relative w-full h-[400vh]">
        {/* Sticky container for the Canvas and text overlays */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-gradient-radial-subtle">
           <CanvasSequence scrollYProgress={scrollYProgress} />
           <ScrollSections scrollYProgress={scrollYProgress} />
        </div>
      </div>
      {/* Subtle bottom footer padding */}
      <div className="h-40 bg-background" />
    </>
  );
}
