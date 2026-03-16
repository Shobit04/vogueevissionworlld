"use client";

import * as React from "react";
import { motion } from "framer-motion";

function useIsFinePointer() {
  const [fine, setFine] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  return fine;
}

export function AnimatedCursor() {
  const finePointer = useIsFinePointer();
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (!finePointer) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [finePointer]);

  if (!finePointer) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
      animate={{
        opacity: visible ? 1 : 0,
        x: pos.x - 10,
        y: pos.y - 10,
      }}
      transition={{ type: "spring", stiffness: 700, damping: 35, mass: 0.15 }}
    >
      <div className="h-5 w-5 rounded-full border border-foreground/25 bg-foreground/5 backdrop-blur" />
    </motion.div>
  );
}
