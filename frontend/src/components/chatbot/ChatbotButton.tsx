"use client";

import * as React from "react";
import { motion } from "framer-motion";

function ChatbotIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.5 10.5h9M7.5 13.5h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 3.75c-4.8 0-8.75 3.32-8.75 7.4 0 2.32 1.28 4.38 3.3 5.73v2.87c0 .44.48.72.87.5l3.1-1.77c.48.07.97.1 1.48.1 4.8 0 8.75-3.32 8.75-7.4S16.8 3.75 12 3.75Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatbotButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      aria-label={open ? "Close ASK SHOBIT" : "Open ASK SHOBIT"}
      onClick={onClick}
      className="fixed bottom-6 right-6 z-[70] grid h-[60px] w-[60px] place-items-center rounded-full border border-border/60 bg-background/45 text-foreground/90 shadow-sm backdrop-blur transition"
      style={{ boxShadow: "0 16px 50px hsl(var(--primary)/0.20), 0 10px 30px hsl(var(--accent)/0.12)" }}
      initial={false}
      animate={{ opacity: open ? 1 : 0.8, scale: open ? 1.02 : 1 }}
      whileHover={{ opacity: 1, scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--primary)/0.22)] to-[hsl(var(--accent)/0.22)] blur-xl" />
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--primary)/0.18)] to-[hsl(var(--accent)/0.18)] opacity-90" />
      <ChatbotIcon className="relative h-6 w-6" />
    </motion.button>
  );
}
