"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ParallaxGlow({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.35, 0.15]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y, opacity }}
      aria-hidden
    />
  );
}
