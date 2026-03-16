"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChatMessage, type ChatMessageModel } from "@/components/chatbot/ChatMessage";

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl border border-border/60 bg-card/25 px-4 py-3 text-sm backdrop-blur">
        <span className="inline-flex items-center gap-1">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-foreground/60"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-foreground/60"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
          />
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-foreground/60"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
        </span>
      </div>
    </div>
  );
}

export function ChatWindow({
  open,
  messages,
  typing,
  quickQuestions,
  onQuickQuestion,
  onSend,
}: {
  open: boolean;
  messages: ChatMessageModel[];
  typing: boolean;
  quickQuestions: string[];
  onQuickQuestion: (q: string) => void;
  onSend: (text: string) => void;
}) {
  const [text, setText] = React.useState("");
  const listRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    }, 50);
    return () => window.clearTimeout(t);
  }, [open, messages.length, typing]);

  function submit() {
    const q = text.trim();
    if (!q) return;
    setText("");
    onSend(q);
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          role="dialog"
          aria-label="ASK SHOBIT"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 right-6 z-[70] w-[360px] max-w-[calc(100vw-3rem)]"
        >
          <motion.div
            className="rounded-3xl p-[1px]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, hsl(var(--primary)/0.85), hsl(var(--accent)/0.85), hsl(var(--primary)/0.85))",
              backgroundSize: "200% 200%",
            }}
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="overflow-hidden rounded-3xl border border-border/60 bg-background/55 backdrop-blur">
              <div className="relative border-b border-border/60 px-5 py-4">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-90"
                  style={{
                    background:
                      "linear-gradient(90deg, hsl(var(--primary)/0.35), hsl(var(--accent)/0.28))",
                  }}
                />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <Badge variant="glow">ASK SHOBIT</Badge>
                    <Badge>Local</Badge>
                  </div>
                  <p className="mt-2 text-sm font-semibold tracking-tight">ASK SHOBIT</p>
                  <p className="mt-1 text-xs text-muted-foreground">Ask anything about VogueVissionWorlld</p>
                </div>
              </div>

              <div ref={listRef} className="max-h-[360px] overflow-auto px-4 py-4">
                {messages.length === 0 ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Try a quick question:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickQuestions.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => onQuickQuestion(q)}
                          className="rounded-full border border-border/60 bg-card/25 px-3 py-1.5 text-xs text-foreground/90 backdrop-blur transition hover:bg-card/35"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <ChatMessage key={m.id} msg={m} />
                    ))}
                    {typing ? <TypingIndicator /> : null}
                  </div>
                )}
              </div>

              <div className="border-t border-border/60 p-4">
                <div className="flex gap-2">
                  <Input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Ask a question…"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") submit();
                    }}
                  />
                  <Button onClick={submit} className="rounded-xl">
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
