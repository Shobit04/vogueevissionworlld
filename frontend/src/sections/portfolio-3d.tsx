"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox, Text, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

type Selected = {
  idx: number;
  image?: UnsplashImage;
};

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.7, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.35, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Gallery({
  images,
  onSelect,
}: {
  images: UnsplashImage[];
  onSelect: (sel: Selected) => void;
}) {
  const [hovered, setHovered] = React.useState<number | null>(null);
  const textures = useTexture(images.map((img) => img.url));

  return (
    <group>
      {cases.map((c, i) => {
        const x = (i - (cases.length - 1) / 2) * 1.55;
        const y = Math.sin(i * 0.7) * 0.08;
        const z = 0;

        const isHovered = hovered === i;
        return (
          <Float
            key={c.brand}
            speed={0.9 + i * 0.05}
            rotationIntensity={0.15}
            floatIntensity={0.35}
            position={[x, y, z]}
          >
            <group
              position={[0, 0, isHovered ? 0.35 : 0]}
              rotation={[0, isHovered ? 0.12 : 0, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(i);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                setHovered(null);
                document.body.style.cursor = "default";
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect({ idx: i, image: images[i] });
              }}
            >
              {/* glass backing */}
              <RoundedBox args={[1.32, 0.86, 0.08]} radius={0.14} smoothness={6}>
                <meshPhysicalMaterial
                  roughness={0.22}
                  metalness={0.2}
                  transmission={0.22}
                  thickness={0.8}
                  transparent
                  opacity={0.55}
                  clearcoat={1}
                  clearcoatRoughness={0.2}
                  color={new THREE.Color("#0b0b12")}
                  emissive={new THREE.Color(i % 2 === 0 ? "#a78bfa" : "#22d3ee")}
                  emissiveIntensity={0.12}
                />
              </RoundedBox>

              {/* media plane */}
              <mesh position={[0, 0, 0.06]} scale={isHovered ? 1.06 : 1}>
                <planeGeometry args={[1.22, 0.76, 1, 1]} />
                <meshStandardMaterial
                  map={Array.isArray(textures) ? textures[i] : textures}
                  roughness={0.55}
                  metalness={0.0}
                  emissive={new THREE.Color("#000000")}
                />
              </mesh>

              {/* title overlay in 3D */}
              <Text
                position={[0, -0.52, 0.08]}
                fontSize={0.11}
                color={"#ffffff"}
                anchorX="center"
                anchorY="middle"
              >
                {c.brand}
              </Text>

            </group>
          </Float>
        );
      })}
    </group>
  );
}

export function Portfolio3D() {
  const [images, setImages] = React.useState<UnsplashImage[]>([]);
  const [selected, setSelected] = React.useState<Selected | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    const query = "creator marketing brand campaign influencer collaboration digital branding fashion campaign";

    (async () => {
      try {
        const res = await fetch(`/api/unsplash?q=${encodeURIComponent(query)}&per_page=${cases.length}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = (await res.json()) as { images?: UnsplashImage[] };
        if (Array.isArray(json.images)) setImages(json.images);
      } catch {
        // ignore
      }
    })();

    return () => controller.abort();
  }, []);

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
            <Badge variant="glow">3D</Badge>
            <Badge>Floating gallery</Badge>
          </div>

          <div className="mt-5 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-5xl">
                Work in 3D space
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Hover to lift. Click to open details. Real-time lighting for depth.
              </p>
            </div>

            <Button asChild variant="outline" className="hidden sm:inline-flex">
              <Link href="/portfolio">View portfolio</Link>
            </Button>
          </div>
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border/60 bg-card/20 backdrop-blur">
          <div className="flex items-center gap-3 border-b border-border/60 px-6 py-4 text-xs text-muted-foreground">
            <span className="h-1 w-1 rounded-full bg-foreground/60" />
            <span>Move your cursor to shift the camera</span>
            <span className="ml-auto">Interactive 3D</span>
          </div>

          <div className="relative h-[420px] sm:h-[520px]">
            <Canvas
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              camera={{ position: [0, 0.35, 5.2], fov: 42 }}
            >
              <ambientLight intensity={0.6} />
              <pointLight position={[2.4, 1.6, 2.2]} intensity={1.3} color={"#6ee7ff"} />
              <pointLight position={[-2.2, 0.6, -1.2]} intensity={1.1} color={"#a78bfa"} />
              <Rig />
              <Environment preset="city" />

              {images.length ? <Gallery images={images} onSelect={setSelected} /> : null}
            </Canvas>

            {!images.length ? (
              <div className="absolute inset-0 grid place-items-center">
                <p className="text-sm text-muted-foreground">Loading Unsplash images…</p>
              </div>
            ) : null}
          </div>

          <div className="p-6 sm:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/portfolio">View portfolio</Link>
            </Button>
          </div>
        </div>
      </div>

      {selected ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/60 p-4 backdrop-blur">
          <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-border/60 bg-card/60 backdrop-blur">
            <div className="flex items-center justify-between gap-4 border-b border-border/60 p-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-muted-foreground">PORTFOLIO DETAIL</p>
                <p className="mt-1 text-lg font-semibold tracking-tight [font-family:var(--font-space)]">
                  {cases[selected.idx].brand}
                </p>
              </div>
              <Button variant="outline" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>

            <div className="grid gap-6 p-5 sm:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/60 bg-muted/40">
                {selected.image ? (
                  <Image
                    src={selected.image.url}
                    alt={selected.image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 520px"
                    loading="lazy"
                  />
                ) : null}
              </div>

              <div>
                <p className="text-sm text-muted-foreground">{cases[selected.idx].desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cases[selected.idx].tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-[11px] font-medium text-foreground/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {selected.image ? (
                  <p className="mt-5 text-xs text-muted-foreground">
                    Photo by{" "}
                    <a
                      className="underline underline-offset-2 hover:text-foreground"
                      href={selected.image.authorUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {selected.image.authorName}
                    </a>
                    {" "}on{" "}
                    <a
                      className="underline underline-offset-2 hover:text-foreground"
                      href={selected.image.photoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Unsplash
                    </a>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.45)] to-transparent" />
    </section>
  );
}
