"use client";

import * as React from "react";
import { motion } from "framer-motion";

export type ChatRole = "user" | "bot";

export type ChatMessageModel = {
  id: string;
  role: ChatRole;
  text: string;
};

export function ChatMessage({ msg }: { msg: ChatMessageModel }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={isUser ? "flex justify-end" : "flex justify-start"}
    >
      <div
        className={
          "max-w-[85%] rounded-2xl p-[1px] " +
          (isUser
            ? "bg-gradient-to-r from-[hsl(var(--accent)/0.65)] to-[hsl(var(--primary)/0.65)]"
            : "bg-gradient-to-r from-[hsl(var(--primary)/0.55)] to-[hsl(var(--accent)/0.45)]")
        }
      >
        <div
          className={
            "rounded-2xl border border-border/60 bg-card/25 px-4 py-3 text-sm backdrop-blur " +
            (isUser ? "text-foreground" : "text-foreground/95")
          }
        >
          {msg.text}
        </div>
      </div>
    </motion.div>
  );
}
