"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Influencer Marketing",
    desc: "Creator partnerships designed for conversion and cultural relevance.",
  },
  {
    title: "Brand Campaign Strategy",
    desc: "From insight to rollout — launch plans built for the feed and the world.",
  },
  {
    title: "Content Production",
    desc: "Cinematic content systems for short-form, long-form, and everything between.",
  },
  {
    title: "Social Media Growth",
    desc: "Growth loops powered by storytelling, distribution, and community.",
  },
  {
    title: "Creative Direction",
    desc: "Visual worlds, tone, and execution that feel premium and distinct.",
  },
  {
    title: "Brand Identity",
    desc: "Names, narratives, and design language that travel across platforms.",
  },
];

export function ServicesPreview() {
  return (
    <section className="container py-16 sm:py-20">
      <Reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Services</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-3xl">
              Creative built for the AI era
            </h2>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href="/services">All services</Link>
          </Button>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, idx) => (
          <motion.div
            key={s.title}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 450, damping: 30 }}
          >
            <Card className="group h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {s.title}
                  <span className="h-8 w-8 rounded-full bg-gradient-to-r from-[hsl(var(--primary)/0.35)] to-[hsl(var(--accent)/0.35)] opacity-60 blur-sm transition group-hover:opacity-100" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
                <p className="mt-4 text-xs text-muted-foreground/70">0{idx + 1}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 sm:hidden">
        <Button asChild variant="outline" className="w-full">
          <Link href="/services">All services</Link>
        </Button>
      </div>
    </section>
  );
}
