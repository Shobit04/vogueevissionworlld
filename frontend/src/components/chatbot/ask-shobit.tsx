"use client";

import * as React from "react";
import { ChatbotButton } from "@/components/chatbot/ChatbotButton";
import { ChatWindow } from "@/components/chatbot/ChatWindow";
import type { ChatMessageModel } from "@/components/chatbot/ChatMessage";
import knowledgeBase from "../../../data/chatbotKnowledge.json";

type KnowledgeItem = { question: string; answer: string };

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "am",
  "to",
  "of",
  "and",
  "or",
  "in",
  "on",
  "for",
  "with",
  "do",
  "does",
  "did",
  "we",
  "you",
  "your",
  "our",
  "i",
  "me",
  "my",
  "it",
  "this",
  "that",
  "can",
  "could",
  "would",
  "should",
  "how",
  "what",
  "where",
  "who",
  "when",
  "why",
  "please",
]);

function tokenize(text: string) {
  return normalize(text)
    .split(" ")
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

function scoreMatch(query: string, item: KnowledgeItem) {
  const qNorm = normalize(query);
  const iNorm = normalize(item.question);

  if (qNorm === iNorm) return 1_000;
  if (iNorm.includes(qNorm) || qNorm.includes(iNorm)) return 250;

  const qTokens = tokenize(qNorm);
  const iTokens = tokenize(iNorm);
  if (qTokens.length === 0 || iTokens.length === 0) return 0;

  const iSet = new Set(iTokens);
  let overlap = 0;
  for (const t of qTokens) if (iSet.has(t)) overlap += 1;

  const jaccard = overlap / (new Set([...qTokens, ...iTokens]).size || 1);
  return overlap * 20 + Math.round(jaccard * 100);
}

function findBestAnswer(query: string, knowledge: KnowledgeItem[]) {
  let best: { score: number; answer: string } | null = null;
  for (const item of knowledge) {
    const s = scoreMatch(query, item);
    if (!best || s > best.score) best = { score: s, answer: item.answer };
  }

  if (!best || best.score < 35) {
    return "Sorry, I couldn't find that. Please contact our team through the contact page.";
  }
  return best.answer;
}

const quickQuestions = [
  "what is voguevissionworlld",
  "what services do you provide",
  "how can brands collaborate",
  "how can creators join",
  "who built this website",
  "where is the contact page",
] as const;

export function AskShobitChatbot() {
  const [open, setOpen] = React.useState(false);
  const [typing, setTyping] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessageModel[]>([]);
  const knowledge = knowledgeBase as KnowledgeItem[];

  function push(role: ChatMessageModel["role"], text: string) {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, role, text }]);
  }

  function handleSend(text: string) {
    push("user", text);
    setTyping(true);

    const answer = findBestAnswer(text, knowledge);
    window.setTimeout(() => {
      setTyping(false);
      push("bot", answer);
    }, 650);
  }

  function handleQuickQuestion(q: string) {
    if (!open) setOpen(true);
    handleSend(q);
  }

  return (
    <>
      <ChatWindow
        open={open}
        messages={messages}
        typing={typing}
        quickQuestions={[...quickQuestions]}
        onQuickQuestion={handleQuickQuestion}
        onSend={handleSend}
      />
      <ChatbotButton open={open} onClick={() => setOpen((v) => !v)} />
    </>
  );
}
