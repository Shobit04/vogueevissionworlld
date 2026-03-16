"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Line, Sphere, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type NodeType = "creator" | "brand";

type Node = {
  id: string;
  type: NodeType;
  name: string;
  role: string;
  bio: string;
  position: [number, number, number];
};

type Edge = {
  from: string;
  to: string;
};

const nodes: Node[] = [
  {
    id: "c1",
    type: "creator",
    name: "Creator A",
    role: "Beauty · Lifestyle",
    bio: "Short-form storytelling with premium aesthetic and high retention.",
    position: [-1.6, 0.5, 0.2],
  },
  {
    id: "c2",
    type: "creator",
    name: "Creator B",
    role: "Fashion · Editorial",
    bio: "Cinematic edits, fashion-first narratives, and culture-forward taste.",
    position: [-0.8, -0.3, -0.2],
  },
  {
    id: "c3",
    type: "creator",
    name: "Creator C",
    role: "Tech · Reviews",
    bio: "Clean demos + creator-native performance hooks.",
    position: [0.2, 0.65, -0.4],
  },
  {
    id: "c4",
    type: "creator",
    name: "Creator D",
    role: "Fitness · Motivation",
    bio: "Community-led series and launch moments that scale.",
    position: [1.1, -0.1, 0.1],
  },
  {
    id: "c5",
    type: "creator",
    name: "Creator E",
    role: "Food · Culture",
    bio: "Local-to-global vibes with strong narrative pacing.",
    position: [1.8, 0.55, -0.2],
  },
  {
    id: "b1",
    type: "brand",
    name: "Brand X",
    role: "Campaign",
    bio: "Culture-first brand world built for social-native distribution.",
    position: [-0.2, 0.1, 0.55],
  },
  {
    id: "b2",
    type: "brand",
    name: "Brand Y",
    role: "Launch",
    bio: "Creator-led launch system with cinematic hero assets.",
    position: [0.9, 0.35, 0.6],
  },
  {
    id: "b3",
    type: "brand",
    name: "Brand Z",
    role: "Performance",
    bio: "Paid + organic creative engine with fast iteration loops.",
    position: [-1.1, -0.7, 0.35],
  },
];

const edges: Edge[] = [
  { from: "c1", to: "b1" },
  { from: "c2", to: "b1" },
  { from: "c3", to: "b1" },
  { from: "c4", to: "b2" },
  { from: "c5", to: "b2" },
  { from: "c2", to: "b3" },
  { from: "c4", to: "b3" },
];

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

function Rig({ enabled }: { enabled: boolean }) {
  useFrame(({ camera, pointer }) => {
    if (!enabled) return;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.75, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.35, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function NetworkScene({
  interactive,
  onSelect,
}: {
  interactive: boolean;
  onSelect: (node: Node) => void;
}) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const nodeById = React.useMemo(() => {
    const map = new Map<string, Node>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, []);

  return (
    <group>
      <ambientLight intensity={0.55} />
      <pointLight position={[2.4, 1.6, 2.2]} intensity={1.2} color={"#6ee7ff"} />
      <pointLight position={[-2.2, 0.6, -1.2]} intensity={1.0} color={"#a78bfa"} />
      <Environment preset="city" />

      {/* edges */}
      {edges.map((e) => {
        const from = nodeById.get(e.from);
        const to = nodeById.get(e.to);
        if (!from || !to) return null;
        const active = hoveredId === from.id || hoveredId === to.id;
        return (
          <Line
            key={`${e.from}-${e.to}`}
            points={[from.position, to.position]}
            color={active ? "#ffffff" : "#a78bfa"}
            transparent
            opacity={active ? 0.6 : 0.25}
            lineWidth={1}
          />
        );
      })}

      {/* nodes */}
      {nodes.map((n) => {
        const isHovered = hoveredId === n.id;
        const color = n.type === "creator" ? "#a78bfa" : "#22d3ee";
        const emissive = n.type === "creator" ? "#7c3aed" : "#22d3ee";
        const r = n.type === "creator" ? 0.14 : 0.16;

        return (
          <Float key={n.id} speed={0.9} floatIntensity={0.25} rotationIntensity={0.12}>
            <group position={n.position}>
              <Sphere
                args={[r, 24, 24]}
                onPointerOver={(e) => {
                  if (!interactive) return;
                  e.stopPropagation();
                  setHoveredId(n.id);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={(e) => {
                  if (!interactive) return;
                  e.stopPropagation();
                  setHoveredId(null);
                  document.body.style.cursor = "default";
                }}
                onClick={(e) => {
                  if (!interactive) return;
                  e.stopPropagation();
                  onSelect(n);
                }}
              >
                <meshStandardMaterial
                  color={new THREE.Color(color)}
                  roughness={0.2}
                  metalness={0.25}
                  emissive={new THREE.Color(emissive)}
                  emissiveIntensity={isHovered ? 0.75 : 0.35}
                />
              </Sphere>

              <Text
                position={[0, -0.28, 0]}
                fontSize={0.11}
                color={"#ffffff"}
                anchorX="center"
                anchorY="middle"
                fillOpacity={isHovered ? 1 : 0.75}
              >
                {n.name}
              </Text>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

export function CreatorNetwork3D() {
  const reducedMotion = useReducedMotion();
  const coarsePointer = useCoarsePointer();
  const lowEnd = useLowEndDevice();

  const disable3D = Boolean(reducedMotion) || coarsePointer || lowEnd;
  const [selected, setSelected] = React.useState<Node | null>(null);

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
            Hover to glow. Click to preview a profile.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="overflow-hidden rounded-3xl border border-border/60 bg-card/20 backdrop-blur lg:col-span-8">
            <div className="flex items-center gap-3 border-b border-border/60 px-6 py-4 text-xs text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-foreground/60" />
              <span>{disable3D ? "3D disabled on this device" : "Interactive 3D graph"}</span>
              <span className="ml-auto">Nodes + links</span>
            </div>

            <div className="relative h-[380px] sm:h-[460px]">
              {disable3D ? (
                <div className="absolute inset-0 grid place-items-center p-6">
                  <div className="w-full max-w-md rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur">
                    <p className="text-sm font-semibold">Premium fallback</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      This device is set to reduced motion or has a coarse pointer/low resources.
                    </p>
                  </div>
                </div>
              ) : (
                <Canvas
                  dpr={[1, 1.5]}
                  gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                  camera={{ position: [0, 0.3, 4.2], fov: 45 }}
                >
                  <Rig enabled />
                  <NetworkScene interactive onSelect={setSelected} />
                </Canvas>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-base tracking-wide">Profile</CardTitle>
                <CardDescription>{selected ? "Selected node" : "Click a node to preview"}</CardDescription>
              </CardHeader>
              <CardContent>
                {selected ? (
                  <div>
                    <p className="text-sm font-semibold">{selected.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{selected.role}</p>
                    <p className="mt-4 text-sm text-muted-foreground">{selected.bio}</p>
                    <div className="mt-6">
                      <Button variant="outline" onClick={() => setSelected(null)}>
                        Clear selection
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    This panel becomes a creator/brand profile preview.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--primary)/0.45)] to-transparent" />
    </section>
  );
}
