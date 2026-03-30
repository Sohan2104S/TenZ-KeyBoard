"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";

export default function CanvasSequence({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  const maxFrames = 300;

  useEffect(() => {
    // Preload images
    const loadImages = () => {
      let loaded = 0;
      for (let i = 1; i <= maxFrames; i++) {
        const img = new Image();
        const numPattern = String(i).padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${numPattern}.jpg`;
        img.onload = () => {
          loaded++;
          setLoadedCount(loaded);
          // Auto-draw the first frame once it loads, if we are at top
          if (i === 1) drawFrame(scrollYProgress.get());
        };
        imagesRef.current[i - 1] = img;
      }
    };
    loadImages();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drawFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // We can use the container's physical width and height to cover
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Determine the frame based on progress
    const frameIndex = Math.min(maxFrames - 1, Math.max(0, Math.floor(progress * maxFrames)));
    const img = imagesRef.current[frameIndex];

    // Fallback clear
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#050505"; 
    ctx.fillRect(0, 0, width, height);

    if (img && img.complete) {
      // Calculate object-fit: contain or cover
      // We will do "cover" so it acts beautifully like a full-screen reveal
      const imgRatio = img.width / img.height;
      const canvasRatio = width / height;
      
      let drawWidth, drawHeight, offsetX, offsetY;
      
      // Let's use 'contain' logic to keep the keyboard fully visible in center without clipping it out on tall screens
      // However, typical scrollytelling uses "cover". Let's use a hybrid: size it so the keyboard fits.
      // Usually, images are 16:9. We'll stretch them cleanly using object-fit cover logic if the user wants it seamless.
      // Easiest is to fit it centrally:
      if (canvasRatio > imgRatio) {
        drawWidth = width;
        drawHeight = width / imgRatio;
        offsetX = 0;
        offsetY = (height - drawHeight) / 2;
      } else {
        drawWidth = height * imgRatio;
        drawHeight = height;
        offsetX = (width - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    } else {
      // Draw loading text fallback if first few frames aren't loaded and scroll happens fast
      if (loadedCount < maxFrames * 0.1) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "20px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`Loading Sequence... ${loadedCount}/${maxFrames}`, width / 2, height / 2);
      }
    }
  };

  useEffect(() => {
    const handleResize = () => drawFrame(scrollYProgress.get());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    drawFrame(latest);
  });

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
