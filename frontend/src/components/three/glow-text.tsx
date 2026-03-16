"use client";

import * as React from "react";
import { Text } from "@react-three/drei";

export function Glow3DText({
  text,
  size = 0.28,
  color = "#ffffff",
  glow = "#7c3aed",
  position = [0, 0, 0],
  maxWidth = 4,
}: {
  text: string;
  size?: number;
  color?: string;
  glow?: string;
  position?: [number, number, number];
  maxWidth?: number;
}) {
  // Simulated extrusion: stack a few text layers in Z.
  const depthLayers = 6;
  const depthStep = 0.012;

  return (
    <group position={position}>
      {Array.from({ length: depthLayers }).map((_, i) => (
        <Text
          key={i}
          fontSize={size}
          maxWidth={maxWidth}
          anchorX="center"
          anchorY="middle"
          position={[0, 0, -i * depthStep]}
          color={i === 0 ? color : "#0b0b12"}
          outlineWidth={i === 0 ? 0.006 : 0}
          outlineColor={glow}
        >
          {text}
        </Text>
      ))}

      {/* soft glow pass */}
      <Text
        fontSize={size}
        maxWidth={maxWidth}
        anchorX="center"
        anchorY="middle"
        position={[0, 0, 0.02]}
        color={glow}
        fillOpacity={0.22}
      >
        {text}
      </Text>
    </group>
  );
}
