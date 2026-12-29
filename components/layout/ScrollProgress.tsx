"use client";

import { m, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#1D4ED8] origin-left z-50"
      style={{ scaleX }}
    />
  );
}
