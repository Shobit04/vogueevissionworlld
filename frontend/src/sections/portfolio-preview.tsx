"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    brand: "NEON ATHLETICS",
    desc: "Creator-led launch campaign with cinematic product storytelling.",
    preview: "Short-form series + creator collabs",
  },
  {
    brand: "AURORA BEAUTY",
    desc: "Culture-first brand refresh for Gen-Z social platforms.",
    preview: "Identity + content system",
  },
  {
    brand: "HYPERTECH",
    desc: "Paid social + organic content engine built for performance.",
    preview: "UGC + performance edits",
  },
];

export function PortfolioPreview() {
  return (
    <section className="container py-16 sm:py-20">
      <Reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Portfolio</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-3xl">
              Work that moves culture
            </h2>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href="/portfolio">View portfolio</Link>
          </Button>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {projects.map((p) => (
          <motion.div
            key={p.brand}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 450, damping: 30 }}
          >
            <Card className="h-full overflow-hidden">
              <div className="relative h-40 w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.22)] via-transparent to-[hsl(var(--accent)/0.22)]" />
                <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.45),transparent_55%),radial-gradient(circle_at_80%_70%,hsl(var(--accent)/0.35),transparent_55%)]" />
              </div>
              <CardHeader>
                <CardTitle className="text-base tracking-wide">{p.brand}</CardTitle>
                <CardDescription>{p.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground/90">Media preview:</span> {p.preview}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 sm:hidden">
        <Button asChild variant="outline" className="w-full">
          <Link href="/portfolio">View portfolio</Link>
        </Button>
      </div>
    </section>
  );
}
