"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";

export function SplitParallax() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const mediaY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [0.98, 1.02]);

  return (
    <section ref={ref} className="relative">
      <div className="container py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="glow">Parallax</Badge>
                <Badge>Split layout</Badge>
              </div>
              <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-6xl">
                Design the story.
                <span className="block text-muted-foreground">Then ship it everywhere.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm text-muted-foreground sm:text-base">
                A brand world is built in motion — from one hero film to a thousand native edits, creator moments,
                and performance iterations.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              style={{ y: mediaY, scale: mediaScale }}
              className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/25 backdrop-blur"
            >
              <div className="relative h-[420px]">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.18)] via-transparent to-[hsl(var(--accent)/0.18)]" />
                <motion.div
                  style={{ y: glowY }}
                  className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.55),transparent_55%),radial-gradient(circle_at_85%_80%,hsl(var(--accent)/0.45),transparent_55%)]"
                />
                <div className="absolute inset-0 opacity-40 [background:linear-gradient(120deg,transparent,rgba(255,255,255,0.10),transparent)] dark:opacity-25" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                  <p className="text-xs font-semibold tracking-widest text-muted-foreground">SIGNATURE MOVE</p>
                  <p className="mt-2 text-xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-2xl">
                    Cinematic → Social-native → Performance
                  </p>
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                    One premium production, translated into a coherent system across platforms and formats.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--accent)/0.45)] to-transparent" />
    </section>
  );
}
