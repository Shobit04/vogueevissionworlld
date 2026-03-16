"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParallaxGlow } from "@/animations/parallax";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container relative py-20 sm:py-28">
        <ParallaxGlow className="pointer-events-none absolute -left-36 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.35),transparent_60%)] blur-2xl" />
        <ParallaxGlow className="pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.30),transparent_60%)] blur-2xl" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glow">AI-era media agency</Badge>
            <Badge>Creators × Brands</Badge>
            <Badge>Culture-first</Badge>
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-6xl">
            Where Brands and Creators Build Culture
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            We help brands grow through storytelling, creators, and digital culture.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/contact">Work With Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">View Projects</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Strategy", v: "Culture-driven positioning" },
              { k: "Creators", v: "Network-led distribution" },
              { k: "Production", v: "Premium content systems" },
            ].map((item) => (
              <div
                key={item.k}
                className="glow-ring rounded-2xl border border-border/60 bg-card/40 p-5 backdrop-blur"
              >
                <p className="text-sm font-semibold">{item.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.v}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.6)] to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1.2 }}
      />
    </section>
  );
}
