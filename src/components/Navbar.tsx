"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [background, setBackground] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setBackground(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={clsx(
        "fixed top-0 inset-x-0 z-50 transition-colors duration-300",
        background ? "glass-nav py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="text-white font-bold text-lg tracking-tight">
          Wooting 80HE
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          {["Overview", "Technology", "Performance", "Specs", "Buy"].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
              {item}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center">
          <Link
            href="#buy"
            className="text-xs md:text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-white/90 transition-colors"
          >
            Experience Wooting 80HE
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
