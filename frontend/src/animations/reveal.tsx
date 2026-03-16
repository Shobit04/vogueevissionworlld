"use client";

import * as React from "react";
import { motion, type MotionProps, useInView } from "framer-motion";

export function Reveal(
  props: React.PropsWithChildren<
    {
      delay?: number;
      y?: number;
      className?: string;
    } & MotionProps
  >
) {
  const { children, delay = 0, y = 14, className, ...rest } = props;
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
