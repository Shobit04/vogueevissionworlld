"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const AskShobitChatbot = dynamic(
  () => import("@/components/chatbot/ask-shobit").then((m) => m.AskShobitChatbot),
  { ssr: false }
);

export function AskShobitLauncher() {
  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    const enable = () => setEnabled(true);
    const opts: AddEventListenerOptions = { passive: true, once: true };

    window.addEventListener("pointerdown", enable, opts);
    window.addEventListener("keydown", enable, opts);
    window.addEventListener("touchstart", enable, opts);

    return () => {
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
      window.removeEventListener("touchstart", enable);
    };
  }, []);

  if (!enabled) return null;
  return <AskShobitChatbot />;
}
