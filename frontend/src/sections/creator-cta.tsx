"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Button } from "@/components/ui/button";

export function CreatorCta() {
  return (
    <section className="container py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-8 backdrop-blur sm:p-12">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.45),transparent_60%)] blur-2xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-28 -bottom-24 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.40),transparent_60%)] blur-2xl"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <Reveal>
          <p className="text-sm font-semibold text-muted-foreground">Creator Network</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-3xl">
            Creators, let’s build culture together
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Get matched with brands that value your voice. We design campaigns where creativity and performance meet.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/creators">Apply as Creator</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Brands: Start a Campaign</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
