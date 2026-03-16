"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  Line,
  Points,
  PointMaterial,
  Sphere,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import { Glow3DText } from "@/components/three/glow-text";

function Rig({ enabled }: { enabled: boolean }) {
  useFrame(({ camera, pointer }) => {
    if (!enabled) return;
    // Subtle mouse-reactive camera drift.
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.4, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.25, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Particles() {
  const positions = React.useMemo(() => {
    const count = 700;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 * Math.pow(Math.random(), 0.65);
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 1.8;
      arr[i * 3 + 0] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, []);

  return (
    <Points positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        size={0.012}
        sizeAttenuation
        depthWrite={false}
        color={new THREE.Color("#6ee7ff")}
        opacity={0.85}
      />
    </Points>
  );
}

function WireframeOrbit() {
  const pts = React.useMemo(() => {
    const p: THREE.Vector3[] = [];
    const r = 1.8;
    const segments = 120;
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      p.push(new THREE.Vector3(Math.cos(t) * r, Math.sin(t) * 0.22, Math.sin(t) * r));
    }
    return p;
  }, []);

  return <Line points={pts} color="#a78bfa" lineWidth={1} transparent opacity={0.35} />;
}

function SceneContent({ reduced }: { reduced: boolean }) {
  const t = React.useRef(0);
  useFrame((_, delta) => {
    t.current += delta;
  });

  return (
    <group>
      <ambientLight intensity={0.55} />
      <pointLight position={[2.6, 1.2, 2.2]} intensity={1.2} color={"#6ee7ff"} />
      <pointLight position={[-2.2, 0.6, -1.8]} intensity={1.0} color={"#a78bfa"} />

      {/* Floating brand orbs */}
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.55}>
        <Sphere args={[0.55, 32, 32]} position={[-0.9, 0.25, 0.2]}>
          <meshStandardMaterial
            metalness={0.35}
            roughness={0.18}
            color={"#7c3aed"}
            emissive={"#7c3aed"}
            emissiveIntensity={0.55}
          />
        </Sphere>
      </Float>
      <Float speed={1.0} rotationIntensity={0.28} floatIntensity={0.6}>
        <Sphere args={[0.42, 32, 32]} position={[1.15, -0.1, 0.1]}>
          <meshStandardMaterial
            metalness={0.35}
            roughness={0.2}
            color={"#22d3ee"}
            emissive={"#22d3ee"}
            emissiveIntensity={0.5}
          />
        </Sphere>
      </Float>

      {/* Floating cubes */}
      <Float speed={0.9} rotationIntensity={0.55} floatIntensity={0.35}>
        <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.12} smoothness={6} position={[-1.7, -0.45, -0.6]}>
          <meshStandardMaterial metalness={0.55} roughness={0.2} color={"#0b0b12"} emissive={"#a78bfa"} emissiveIntensity={0.18} />
        </RoundedBox>
      </Float>
      <Float speed={1.0} rotationIntensity={0.5} floatIntensity={0.35}>
        <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.12} smoothness={6} position={[1.8, 0.45, -0.9]}>
          <meshStandardMaterial metalness={0.5} roughness={0.22} color={"#0b0b12"} emissive={"#22d3ee"} emissiveIntensity={0.14} />
        </RoundedBox>
      </Float>

      {/* Wireframe shapes */}
      <group position={[0, 0.05, -0.4]} rotation={[0, Math.PI * 0.18, 0]}>
        <WireframeOrbit />
      </group>

      {/* Particle cluster */}
      {!reduced ? <Particles /> : null}

      {/* 3D motto text (subtle, behind UI) */}
      {/* <group position={[0, -0.78, -0.25]} rotation={[0, 0, 0]}>
        <Glow3DText
          text="Where brands and creators build culture"
          size={0.15}
          color="#ffffff"
          glow="#7c3aed"
          maxWidth={6}
        />
      </group> */}

      {/* Lighting environment */}
      <Environment preset="city" />
    </group>
  );
}

export function Hero3DBackground({
  className,
  reduced,
  interactive,
}: {
  className?: string;
  reduced: boolean;
  interactive: boolean;
}) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.2, 4.2], fov: 42 }}
      >
        <Rig enabled={!reduced && interactive} />
        <SceneContent reduced={reduced} />
      </Canvas>
    </div>
  );
}
