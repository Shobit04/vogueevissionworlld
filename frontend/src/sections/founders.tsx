"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type Founder = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

const founders: Founder[] = [
  {
    name: "Co-Founder X",
    role: "Co-Founder · Creative & Culture",
    bio: "Leads creative direction, brand worlds, and culture-first narratives across campaigns and creator ecosystems.",
    initials: "X",
  },
  {
    name: "Co-Founder Y",
    role: "Co-Founder · Growth & Partnerships",
    bio: "Builds creator and brand partnerships, performance strategy, and the systems that turn attention into growth.",
    initials: "Y",
  },
];

export function Founders() {
  return (
    <section className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-0"
        style={{
          background:
            "radial-gradient(900px 600px at 20% 20%, hsl(var(--vv-lavender)/0.55), transparent 60%), radial-gradient(900px 700px at 95% 60%, hsl(var(--vv-neon-blue)/0.14), transparent 62%)",
        }}
      />
      <div className="container py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glow">Founders</Badge>
            <Badge>Technology</Badge>
          </div>

          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-5xl">
            Built by Visionaries
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            A culture-first team powered by modern engineering.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {founders.map((f) => (
            <motion.div
              key={f.name}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            >
              <Card className="group h-full overflow-hidden">
                <div className="relative">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100">
                    <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.25),transparent_62%)] blur-2xl" />
                    <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.18),transparent_62%)] blur-2xl" />
                  </div>

                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-border/60 bg-muted/40">
                        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.22)] via-transparent to-[hsl(var(--accent)/0.20)]" />
                        <div className="absolute inset-0 grid place-items-center">
                          <span className="text-sm font-semibold text-foreground/85">{f.initials}</span>
                        </div>
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="truncate text-base tracking-wide">{f.name}</CardTitle>
                        <CardDescription>{f.role}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground">{f.bio}</p>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-8 rounded-3xl border border-border/60 bg-card/25 p-8 backdrop-blur sm:p-10">
            <p className="text-sm font-semibold tracking-tight [font-family:var(--font-space)]">
              Tech by <span className="text-foreground">Shobit Gupta — AI Engineer</span>
            </p>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground sm:text-base">
              AI systems, automation architecture, and intelligent campaign tools engineered by Shobit Gupta.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.45)] to-transparent" />
    </section>
   );
 }
