"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";

const beats = [
  {
    title: "Culture-first strategy",
    body: "We translate culture into clear positioning — then build the system to ship it consistently.",
  },
  {
    title: "Creator distribution",
    body: "Creators aren’t a channel. They’re a collaboration layer that makes the story feel native.",
  },
  {
    title: "Cinematic production",
    body: "Premium visuals designed for attention — and edited for performance across platforms.",
  },
] as const;

function VisualFrame({ active }: { active: number }) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-border/60 bg-card/30 backdrop-blur lg:h-[520px]">
      <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.55),transparent_55%),radial-gradient(circle_at_80%_70%,hsl(var(--accent)/0.45),transparent_55%)]" />
      <div className="absolute inset-0 opacity-40 [background:linear-gradient(120deg,transparent,rgba(255,255,255,0.10),transparent)] dark:opacity-25" />

      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 p-6 sm:p-10"
          initial={false}
          animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 0.98 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="h-full rounded-2xl border border-border/60 bg-background/30 p-6 backdrop-blur">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground">FRAME 0{i + 1}</p>
            <p className="mt-3 text-lg font-semibold tracking-tight [font-family:var(--font-space)] sm:text-2xl">
              {beats[i].title}
            </p>
            <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">{beats[i].body}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/60 bg-card/30 p-4">
                <p className="text-xs font-semibold text-muted-foreground">Signal</p>
                <p className="mt-1 text-sm">Taste → Trust → Growth</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/30 p-4">
                <p className="text-xs font-semibold text-muted-foreground">Output</p>
                <p className="mt-1 text-sm">Campaign system</p>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.35),transparent_62%)] blur-2xl" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function ScrollStory() {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });

  const active = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 1, 2, 2]);
  const activeRounded = useTransform(active, (v) => Math.round(v));

  const leftY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const [activeIdx, setActiveIdx] = React.useState(0);
  React.useEffect(() => {
    const unsub = activeRounded.on("change", (v) => setActiveIdx(v));
    return () => unsub();
  }, [activeRounded]);

  return (
    <section className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-0"
        style={{
          background:
            "radial-gradient(900px 600px at 10% 20%, hsl(var(--vv-lavender)/0.55), transparent 60%), radial-gradient(900px 700px at 90% 70%, hsl(var(--vv-neon-blue)/0.16), transparent 62%)",
        }}
      />
      <div className="container py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glow">Scroll story</Badge>
            <Badge>Immersive narrative</Badge>
          </div>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-6xl">
            Not a traditional website.
            <span className="block text-muted-foreground">A digital experience.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start">
          <motion.div style={{ y: leftY }} className="lg:col-span-5">
            <div className="space-y-8">
              {beats.map((b, i) => (
                <motion.div
                  key={b.title}
                  className="rounded-3xl border border-border/60 bg-card/30 p-6 backdrop-blur"
                  animate={{
                    opacity: activeIdx === i ? 1 : 0.55,
                    scale: activeIdx === i ? 1 : 0.99,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs font-semibold tracking-widest text-muted-foreground">CHAPTER 0{i + 1}</p>
                  <p className="mt-2 text-xl font-semibold tracking-tight [font-family:var(--font-space)]">
                    {b.title}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div ref={wrapRef} className="relative h-[180vh]">
              <div className="sticky top-24">
                <VisualFrame active={activeIdx} />
                <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-1 w-1 rounded-full bg-foreground/60" />
                  <span>Scroll to progress the story</span>
                  <span className="ml-auto">0{activeIdx + 1}/03</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 rounded-3xl border border-border/60 bg-card/25 p-8 backdrop-blur sm:p-10">
            <p className="text-sm font-semibold text-muted-foreground">Large typography beat</p>
            <p className="mt-3 text-balance text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-5xl">
              We build worlds your audience wants to live in.
            </p>
            <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
              Strategy, creators, and production — designed as one system. So your brand story ships with taste,
              speed, and consistency.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--accent)/0.55)] to-transparent" />
    </section>
  );
}
