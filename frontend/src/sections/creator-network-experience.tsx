"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const CreatorNetwork3D = dynamic(() => import("./creator-network-3d").then((m) => m.CreatorNetwork3D), {
  ssr: false,
});

function useCoarsePointer() {
  const [coarse, setCoarse] = React.useState(false);
  React.useEffect(() => {
    const mqCoarse = window.matchMedia?.("(pointer: coarse)");
    if (!mqCoarse) return;
    const mqAnyFine = window.matchMedia?.("(any-pointer: fine)");
    const mqAnyHover = window.matchMedia?.("(any-hover: hover)");

    const compute = () => {
      const coarsePointer = Boolean(mqCoarse.matches);
      const anyFine = Boolean(mqAnyFine?.matches);
      const anyHover = Boolean(mqAnyHover?.matches);
      setCoarse(coarsePointer && !anyFine && !anyHover);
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
  return coarse;
}

function useLowEndDevice() {
  const [lowEnd, setLowEnd] = React.useState(false);
  React.useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 8;
    const mem = (navigator as any).deviceMemory ?? 8;
    setLowEnd(cores <= 2 || mem <= 2);
  }, []);
  return lowEnd;
}

function Fallback() {
  return (
    <section className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-0"
        style={{
          background:
            "radial-gradient(900px 600px at 15% 30%, hsl(var(--vv-lavender)/0.55), transparent 60%), radial-gradient(900px 700px at 90% 55%, hsl(var(--vv-neon-blue)/0.14), transparent 62%)",
        }}
      />

      <div className="container py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glow">3D</Badge>
            <Badge>Creator network</Badge>
          </div>

          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-5xl">
            Creator ↔ Brand network
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Premium fallback on this device.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-border/60 bg-card/20 p-8 backdrop-blur lg:col-span-8">
            <p className="text-sm font-semibold">3D disabled</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Reduced motion, coarse pointer, or low-resource device detected.
            </p>
          </div>
          <div className="lg:col-span-4">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-base tracking-wide">Profile</CardTitle>
                <CardDescription>3D profile preview appears on capable devices</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Still premium — just lighter.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.45)] to-transparent" />
    </section>
  );
}

export function CreatorNetworkExperience() {
  const reducedMotion = useReducedMotion();
  const coarsePointer = useCoarsePointer();
  const lowEnd = useLowEndDevice();

  const disable3D = Boolean(reducedMotion) || coarsePointer || lowEnd;
  return disable3D ? <Fallback /> : <CreatorNetwork3D />;
}
