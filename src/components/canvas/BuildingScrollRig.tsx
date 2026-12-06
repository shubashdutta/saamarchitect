"use client";

import { Box } from "@react-three/drei";

// Placeholder building blocks rigged for later scroll-driven animation.
export default function BuildingScrollRig() {
  return (
    <group>
      <Box args={[2, 5, 2]} position={[-3, 0, 0]} color="#C8A97E" />
      <Box args={[2, 8, 2]} position={[0, 0, 0]} color="#F5F4F0" opacity={0.55} />
      <Box args={[2, 3, 2]} position={[3, 0, 0]} color="#0D0E10" />
    </group>
  );
}