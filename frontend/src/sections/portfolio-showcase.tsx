"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const cases = [
  {
    brand: "NEON ATHLETICS",
    desc: "Creator-led launch campaign with cinematic product storytelling.",
    tags: ["Creators", "Short-form", "Launch"],
  },
  {
    brand: "AURORA BEAUTY",
    desc: "Culture-first brand refresh built for scroll-native platforms.",
    tags: ["Brand", "Content system", "UGC"],
  },
  {
    brand: "HYPERTECH",
    desc: "Performance creative engine across paid + organic.",
    tags: ["Paid social", "Edits", "Iteration"],
  },
  {
    brand: "STUDIO NOVA",
    desc: "Editorial campaign world-building with a fashion-forward edge.",
    tags: ["Editorial", "Cinematic", "Design"],
  },
  {
    brand: "CIRCUIT COFFEE",
    desc: "Community-driven creator activations that feel local and global.",
    tags: ["Community", "Events", "Creators"],
  },
] as const;

type UnsplashImage = {
  id: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  authorName: string;
  authorUrl: string;
  photoUrl: string;
};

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

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function TiltShell({
  children,
  disabled,
}: {
  children: (args: { rotateX: MotionValue<number>; rotateY: MotionValue<number>; light: MotionValue<string> }) => React.ReactNode;
  disabled: boolean;
}) {
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(45);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.25 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.25 });

  const light = useMotionTemplate`radial-gradient(260px circle at ${mx}% ${my}%, rgba(255,255,255,0.30), transparent 60%)`;

  return (
    <motion.div
      className="will-change-transform"
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onPointerMove={(e) => {
        if (disabled) return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const px = clamp(((e.clientX - r.left) / r.width) * 100, 0, 100);
        const py = clamp(((e.clientY - r.top) / r.height) * 100, 0, 100);
        mx.set(px);
        my.set(py);

        const tiltX = ((py - 50) / 50) * -10;
        const tiltY = ((px - 50) / 50) * 10;
        rotateXRaw.set(tiltX);
        rotateYRaw.set(tiltY);
      }}
      onPointerLeave={() => {
        rotateXRaw.set(0);
        rotateYRaw.set(0);
        mx.set(50);
        my.set(45);
      }}
    >
      {children({ rotateX, rotateY, light })}
    </motion.div>
  );
}

export function PortfolioShowcase() {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [maxDrag, setMaxDrag] = React.useState(0);
  const [images, setImages] = React.useState<UnsplashImage[]>([]);
  const coarsePointer = useCoarsePointer();

  React.useEffect(() => {
    const controller = new AbortController();
    const query =
      "creator marketing brand campaign influencer collaboration digital branding fashion campaign";

    (async () => {
      try {
        const res = await fetch(
          `/api/unsplash?q=${encodeURIComponent(query)}&per_page=${cases.length}`,
          { signal: controller.signal }
        );

        if (!res.ok) return;
        const json = (await res.json()) as { images?: UnsplashImage[] };
        if (Array.isArray(json.images)) setImages(json.images);
      } catch {
        // ignore
      }
    })();

    return () => controller.abort();
  }, []);

  React.useLayoutEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(nextMax);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  React.useEffect(() => {
    const t = window.setTimeout(() => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(nextMax);
    }, 100);
    return () => window.clearTimeout(t);
  }, [images.length]);

  return (
    <section className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-0"
        style={{
          background:
            "radial-gradient(980px 720px at 15% 20%, hsl(var(--vv-lavender)/0.55), transparent 60%), radial-gradient(980px 720px at 95% 30%, hsl(var(--vv-neon-blue)/0.16), transparent 62%), radial-gradient(980px 720px at 60% 110%, hsl(var(--vv-lavender-2)/0.45), transparent 62%)",
        }}
      />
      <div className="container py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="glow">Interactive</Badge>
            <Badge>Portfolio showcase</Badge>
          </div>

          <div className="mt-5 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-5xl">
                Work that moves culture
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Drag through selected worlds — built with strategy, creators, and cinematic production.
              </p>
            </div>

            <Button asChild variant="outline" className="hidden sm:inline-flex">
              <Link href="/portfolio">View portfolio</Link>
            </Button>
          </div>
        </Reveal>

        <div className="mt-10 rounded-3xl border border-border/60 bg-card/25 p-4 backdrop-blur sm:p-6">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-1 w-1 rounded-full bg-foreground/60" />
            <span>Drag to explore</span>
            <span className="ml-auto">Selected cases</span>
          </div>

          <div ref={viewportRef} className="mt-4 overflow-hidden">
            <motion.div
              ref={trackRef}
              className="flex gap-4"
              drag="x"
              dragConstraints={{ left: -maxDrag, right: 0 }}
              dragElastic={0.06}
              whileTap={{ cursor: "grabbing" }}
              style={{ cursor: "grab" }}
            >
              {cases.map((c, i) => {
                const img = images[i];
                return (
                  <motion.div
                    key={c.brand}
                    className="w-[280px] flex-none [perspective:1000px] sm:w-[340px]"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  >
                    <TiltShell disabled={coarsePointer}>
                      {({ light }) => (
                        <Card className="group relative h-full overflow-hidden">
                          <div className="relative h-48 w-full">
                            {img ? (
                              <motion.div
                                className="absolute inset-0"
                                whileHover={{ scale: coarsePointer ? 1 : 1.06 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                              >
                                <Image
                                  src={img.url}
                                  alt={img.alt}
                                  fill
                                  className="object-cover"
                                  sizes="(max-width: 640px) 280px, 340px"
                                  loading="lazy"
                                />
                              </motion.div>
                            ) : (
                              <div className="absolute inset-0">
                                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.24)] via-transparent to-[hsl(var(--accent)/0.24)]" />
                                <motion.div
                                  className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.55),transparent_55%),radial-gradient(circle_at_85%_75%,hsl(var(--accent)/0.45),transparent_55%)]"
                                  animate={{
                                    backgroundPosition: ["0% 0%", "100% 60%", "0% 0%"],
                                  }}
                                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                />
                              </div>
                            )}

                            {/* dynamic light reflection */}
                            <motion.div
                              aria-hidden
                              className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
                              style={{ backgroundImage: light }}
                            />

                            {/* hover overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/25 to-transparent opacity-100 [@media(hover:hover)]:opacity-70 [@media(hover:hover)]:group-hover:opacity-100" />
                            <div className="absolute inset-x-0 bottom-0 p-5">
                              <motion.p
                                className="text-xs font-semibold tracking-widest text-muted-foreground"
                                initial={false}
                                animate={{ opacity: 1 }}
                              >
                                CASE 0{i + 1}
                              </motion.p>
                              <motion.p
                                className="mt-1 text-lg font-semibold tracking-tight [font-family:var(--font-space)]"
                                initial={false}
                                animate={{ y: 0, opacity: 1 }}
                              >
                                {c.brand}
                              </motion.p>
                              <motion.p
                                className="mt-1 text-sm text-muted-foreground"
                                initial={false}
                                animate={{ y: 0, opacity: 1 }}
                              >
                                {c.tags.join(" • ")}
                              </motion.p>
                            </div>
                          </div>

                          <CardHeader>
                            <CardTitle className="text-base tracking-wide">{c.brand}</CardTitle>
                            <CardDescription>{c.desc}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2">
                              {c.tags.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-[11px] font-medium text-foreground/85"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            {img ? (
                              <p className="mt-4 text-xs text-muted-foreground">
                                Photo by{" "}
                                <a
                                  className="underline underline-offset-2 hover:text-foreground"
                                  href={img.authorUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  {img.authorName}
                                </a>
                                {" "}on{" "}
                                <a
                                  className="underline underline-offset-2 hover:text-foreground"
                                  href={img.photoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Unsplash
                                </a>
                              </p>
                            ) : null}
                          </CardContent>
                        </Card>
                      )}
                    </TiltShell>
                  </motion.div>
                );
              })}

              <div className="w-2 flex-none" />
            </motion.div>
          </div>

          <div className="mt-6 sm:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/portfolio">View portfolio</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.45)] to-transparent" />
    </section>
  );
}
