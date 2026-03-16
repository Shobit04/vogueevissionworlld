"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Line, ScrollControls, useScroll, Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function CameraRig() {
  const scroll = useScroll();
  const target = React.useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = scroll.offset; // 0..1
    const z = THREE.MathUtils.lerp(4.5, -8.5, t);
    const y = THREE.MathUtils.lerp(0.3, 0.15, t);

    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, z, 4.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, y, 4.5, delta);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.35, 4.5, delta);

    const lookZ = THREE.MathUtils.lerp(0, -8, t);
    target.set(0, 0, lookZ);
    state.camera.lookAt(target);
  });

  return null;
}

function SceneOne() {
  return (
    <group position={[0, 0, 0]}>
      <Float speed={1.2} rotationIntensity={0.55} floatIntensity={0.7}>
        <mesh position={[-1.7, 0.55, 0]}>
          <sphereGeometry args={[0.55, 64, 64]} />
          <meshStandardMaterial emissive="#7c3aed" emissiveIntensity={1.4} color="#0b0f1a" roughness={0.25} metalness={0.55} />
        </mesh>
      </Float>
      <Float speed={1.05} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh position={[1.6, -0.05, -0.2]}>
          <sphereGeometry args={[0.72, 64, 64]} />
          <meshStandardMaterial emissive="#38bdf8" emissiveIntensity={1.2} color="#0b0f1a" roughness={0.22} metalness={0.6} />
        </mesh>
      </Float>
      <mesh position={[0, 0.05, -0.6]} rotation={[0.15, 0.35, 0]}>
        <torusKnotGeometry args={[0.48, 0.16, 140, 18]} />
        <meshStandardMaterial color="#0b0f1a" roughness={0.15} metalness={0.85} emissive="#a78bfa" emissiveIntensity={0.35} />
      </mesh>

      <Line
        points={[
          [-2.4, -0.5, -0.8],
          [-1.2, 0.15, -1.2],
          [0, -0.3, -1.65],
          [1.2, 0.1, -2.15],
          [2.5, -0.35, -2.6],
        ]}
        color="#a78bfa"
        lineWidth={1}
        transparent
        opacity={0.55}
      />
    </group>
  );
}

function Card({ position, label, tint }: { position: [number, number, number]; label: string; tint: string }) {
  return (
    <group position={position}>
      <RoundedBox args={[1.9, 1.2, 0.08]} radius={0.18} smoothness={6} rotation={[0.05, -0.15, 0]}>
        <meshStandardMaterial color="#0b0f1a" roughness={0.35} metalness={0.55} emissive={tint} emissiveIntensity={0.25} />
      </RoundedBox>
      <Html center transform distanceFactor={7}>
        <div
          style={{
            minWidth: 190,
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.14)",
            background: "rgba(10,12,18,0.45)",
            backdropFilter: "blur(10px)",
            padding: "12px 14px",
            color: "rgba(255,255,255,0.9)",
            fontSize: 12,
            letterSpacing: 0.2,
            boxShadow: "0 18px 60px rgba(124, 58, 237, 0.18)",
          }}
        >
          <div style={{ fontWeight: 650, marginBottom: 4 }}>{label}</div>
          <div style={{ opacity: 0.8 }}>Hover-ready 3D surface</div>
        </div>
      </Html>
    </group>
  );
}

function SceneTwo() {
  return (
    <group position={[0, 0, -4]}>
      <Card position={[-1.55, 0.4, 0]} label="Campaign Film" tint="#38bdf8" />
      <Card position={[1.55, -0.2, -0.25]} label="Brand Identity" tint="#a78bfa" />
      <mesh position={[0, -0.7, -0.7]} rotation={[0.2, 0.4, 0]}>
        <boxGeometry args={[3.8, 0.08, 1.2]} />
        <meshStandardMaterial color="#0b0f1a" roughness={0.4} metalness={0.35} emissive="#22c55e" emissiveIntensity={0.08} />
      </mesh>
    </group>
  );
}

function Node({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={1} rotationIntensity={0.35} floatIntensity={0.35}>
      <mesh position={position}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial emissive={color} emissiveIntensity={1.0} color="#0b0f1a" roughness={0.25} metalness={0.65} />
      </mesh>
    </Float>
  );
}

function SceneThree() {
  const nodes = React.useMemo(
    () => [
      { p: [-1.9, 0.5, 0.0] as [number, number, number], c: "#a78bfa" },
      { p: [-1.0, -0.1, -0.4] as [number, number, number], c: "#38bdf8" },
      { p: [0.0, 0.2, -0.9] as [number, number, number], c: "#a78bfa" },
      { p: [1.05, 0.0, -0.35] as [number, number, number], c: "#38bdf8" },
      { p: [1.9, 0.55, 0.1] as [number, number, number], c: "#a78bfa" },
      { p: [0.0, -0.8, -0.15] as [number, number, number], c: "#38bdf8" },
    ],
    []
  );

  return (
    <group position={[0, 0, -8]}>
      {nodes.map((n, i) => (
        <Node key={i} position={n.p} color={n.c} />
      ))}
      <Line points={[nodes[0]!.p, nodes[2]!.p, nodes[4]!.p]} color="#a78bfa" transparent opacity={0.45} />
      <Line points={[nodes[1]!.p, nodes[2]!.p, nodes[3]!.p]} color="#38bdf8" transparent opacity={0.45} />
      <Line points={[nodes[5]!.p, nodes[2]!.p]} color="#22c55e" transparent opacity={0.28} />

      <Html center transform distanceFactor={8} position={[0, 0.95, -0.25]}>
        <div
          style={{
            borderRadius: 999,
            padding: "8px 12px",
            border: "1px solid rgba(255,255,255,0.14)",
            background: "rgba(10,12,18,0.45)",
            backdropFilter: "blur(10px)",
            color: "rgba(255,255,255,0.9)",
            fontSize: 12,
            letterSpacing: 0.2,
          }}
        >
          Creator ↔ Brand network
        </div>
      </Html>
    </group>
  );
}

export function Scroll3DScenes() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0.25, 4.5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <color attach="background" args={["#060813"]} />
        <fog attach="fog" args={["#060813", 8, 18]} />

        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 6]} intensity={1.15} />
        <pointLight position={[-5, 2, 2]} intensity={0.8} color={"#a78bfa"} />
        <pointLight position={[5, -1, 1]} intensity={0.65} color={"#38bdf8"} />

        <Environment preset="city" />

        <ScrollControls pages={3} damping={0.18}>
          <CameraRig />
          <SceneOne />
          <SceneTwo />
          <SceneThree />
        </ScrollControls>
      </Canvas>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/90 to-transparent" />
      </div>
    </div>
  );
}
