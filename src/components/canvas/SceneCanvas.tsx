"use client";

import { Canvas } from "@react-three/fiber";
import LightingRig from "./LightingRig";
import BuildingScrollRig from "./BuildingScrollRig";

export default function SceneCanvas() {
  return (
    <Canvas
      className="block h-full w-full"
      dpr={[1, 2]}
      camera={{ position: [0, 6, 12], fov: 40 }}
      shadows
    >
      <LightingRig />
      <BuildingScrollRig />
    </Canvas>
  );
}