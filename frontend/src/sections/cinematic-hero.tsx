"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Hero3DBackground = dynamic(
  () => import("@/components/three/hero-background").then((m) => m.Hero3DBackground),
  { ssr: false }
);

const sublines = [
  "Storytelling that feels cinematic.",
  "Creator-led campaigns built for culture.",
  "Premium visuals. Clear strategy. Real growth.",
] as const;

export function CinematicHero() {
  const [idx, setIdx] = React.useState(0);
  const reducedMotion = useReducedMotion();
  const [touchOnlyPointer, setTouchOnlyPointer] = React.useState(false);
  const [lowEndDevice, setLowEndDevice] = React.useState(false);

  React.useEffect(() => {
    const t = window.setInterval(() => setIdx((i) => (i + 1) % sublines.length), 3200);
    return () => window.clearInterval(t);
  }, []);

  React.useEffect(() => {
    const mqCoarse = window.matchMedia?.("(pointer: coarse)");
    if (!mqCoarse) return;
    const mqAnyFine = window.matchMedia?.("(any-pointer: fine)");
    const mqAnyHover = window.matchMedia?.("(any-hover: hover)");

    const compute = () => {
      const coarse = Boolean(mqCoarse.matches);
      const anyFine = Boolean(mqAnyFine?.matches);
      const anyHover = Boolean(mqAnyHover?.matches);
      setTouchOnlyPointer(coarse && !anyFine && !anyHover);
    };

    compute();
    mqCoarse.addEventListener?.("change", compute);
    mqAnyFine?.addEventListener?.("change", compute);
    mqAnyHover?.addEventListener?.("change", compute);
    return () => {
      mqCoarse.removeEventListener?.("change", compute);
      mqAnyFine?.removeEventListener?.("change", compute);
      mqAnyHover?.removeEventListener?.("change", compute);
    };
  }, []);

  React.useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 8;
    const mem = (navigator as any).deviceMemory ?? 8;
    setLowEndDevice(cores <= 2 || mem <= 2);
  }, []);

  const reduce3D = Boolean(reducedMotion) || touchOnlyPointer || lowEndDevice;

  return (
    <section className="relative overflow-hidden">
      {/* Animated gradient stage */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 -z-10">
          {/* 3D background (disabled on mobile/low-end/reduced-motion) */}
          <Hero3DBackground
            className="absolute inset-0 opacity-70 dark:opacity-80"
            reduced={reduce3D}
            interactive={!touchOnlyPointer}
          />
        </div>
        <div
          className="absolute inset-0 opacity-70 dark:opacity-0"
          style={{
            background:
              "radial-gradient(900px 600px at 20% 10%, hsl(var(--vv-lavender)/0.75), transparent 60%), radial-gradient(900px 600px at 90% 25%, hsl(var(--vv-neon-blue)/0.20), transparent 62%), radial-gradient(900px 700px at 50% 110%, hsl(var(--vv-lavender-2)/0.60), transparent 62%)",
          }}
        />
        <motion.div
          className="absolute -left-56 -top-56 h-[680px] w-[680px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, hsl(var(--primary)/0.55), transparent 60%)",
          }}
          animate={{ x: [0, 30, 0], y: [0, 18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-56 top-10 h-[720px] w-[720px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 70% 35%, hsl(var(--accent)/0.45), transparent 62%)",
          }}
          animate={{ x: [0, -26, 0], y: [0, -22, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 [background:radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_55%)] dark:[background:radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.06),transparent_55%)]" />
        <div className="absolute inset-0 opacity-40 [background:linear-gradient(to_bottom,transparent,rgba(0,0,0,0.45))] dark:opacity-60" />
      </motion.div>

      <div className="container relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center py-16">
        <div className="mx-auto w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2"
          >
            <Badge variant="glow">VogueVissionWorlld</Badge>
            <Badge>AI-era media agency</Badge>
            <Badge>Creators × Brands</Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-balance text-5xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-7xl lg:text-8xl"
          >
            Where Brands and
            <span className="relative ml-3 inline-block">
              <span className="relative z-10">Creators</span>
              <span className="pointer-events-none absolute -inset-x-2 bottom-2 -z-0 h-4 rounded-full bg-gradient-to-r from-[hsl(var(--primary)/0.45)] to-[hsl(var(--accent)/0.45)] blur" />
            </span>
            <span className="block">Build Culture</span>
          </motion.h1>

          <div className="mt-6 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-pretty text-base text-muted-foreground sm:text-lg"
              >
                {sublines[idx]}
              </motion.p>
            </AnimatePresence>
            <p className="mt-3 text-sm text-muted-foreground">
              We help brands grow through storytelling, creators, and digital culture.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button asChild size="lg">
              <Link href="/contact">Work With Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">View Projects</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-4 sm:grid-cols-3"
          >
            {[
              { k: "Strategy", v: "Culture-driven positioning" },
              { k: "Creators", v: "Network-led distribution" },
              { k: "Production", v: "Premium content systems" },
            ].map((item) => (
              <div
                key={item.k}
                className="glow-ring rounded-2xl border border-border/60 bg-card/30 p-5 backdrop-blur"
              >
                <p className="text-sm font-semibold">{item.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.v}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto flex w-full justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden sm:inline">Scroll</span>
            <span className="relative h-8 w-5 rounded-full border border-border/70">
              <motion.span
                className="absolute left-1/2 top-2 h-1 w-1 -translate-x-1/2 rounded-full bg-foreground/70"
                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.6)] to-transparent" />
    </section>
  );
}
