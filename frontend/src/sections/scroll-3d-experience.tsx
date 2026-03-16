"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";

const Scroll3DScenes = dynamic(() => import("./scroll-3d-scenes").then((m) => m.Scroll3DScenes), {
  ssr: false,
});

function useTouchOnlyPointer() {
  const [touchOnly, setTouchOnly] = React.useState(false);
  React.useEffect(() => {
    const mqCoarse = window.matchMedia?.("(pointer: coarse)");
    if (!mqCoarse) return;
    const mqAnyFine = window.matchMedia?.("(any-pointer: fine)");
    const mqAnyHover = window.matchMedia?.("(any-hover: hover)");

    const compute = () => {
      const coarse = Boolean(mqCoarse.matches);
      const anyFine = Boolean(mqAnyFine?.matches);
      const anyHover = Boolean(mqAnyHover?.matches);
      setTouchOnly(coarse && !anyFine && !anyHover);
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
  return touchOnly;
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

export function Scroll3DExperience() {
  const reducedMotion = useReducedMotion();
  const touchOnlyPointer = useTouchOnlyPointer();
  const lowEnd = useLowEndDevice();
  const disable3D = Boolean(reducedMotion) || touchOnlyPointer || lowEnd;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-0"
        style={{
          background:
            "radial-gradient(980px 720px at 15% 20%, hsl(var(--vv-lavender)/0.55), transparent 60%), radial-gradient(980px 720px at 95% 30%, hsl(var(--vv-neon-blue)/0.16), transparent 62%)",
        }}
      />

      <div className="container relative py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glow">Scroll</Badge>
            <Badge>3D storytelling</Badge>
          </div>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-5xl">
            Scroll through scenes
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Apple-style camera travel across a 3D narrative.
          </p>
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border/60 bg-card/15 backdrop-blur">
          <div className="flex items-center gap-3 border-b border-border/60 px-6 py-4 text-xs text-muted-foreground">
            <span className="h-1 w-1 rounded-full bg-foreground/60" />
            <span>{disable3D ? "3D disabled on this device" : "Scroll inside the frame"}</span>
            <span className="ml-auto">Scenes: 1 → 2 → 3</span>
          </div>

          <div className="relative h-[520px] sm:h-[640px]">
            {disable3D ? (
              <div className="absolute inset-0 grid place-items-center p-6">
                <div className="w-full max-w-xl rounded-3xl border border-border/60 bg-card/35 p-7 backdrop-blur">
                  <p className="text-sm font-semibold">Premium fallback</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Reduced motion, coarse pointer, or low resources detected.
                  </p>
                </div>
              </div>
            ) : (
              <Scroll3DScenes />
            )}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--accent)/0.45)] to-transparent" />
    </section>
  );
}
