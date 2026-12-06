"use client";

// Base scene lighting: soft fill + accent-tinted directional key light.
// Three.js objects are JSX intrinsics in @react-three/fiber — no import needed.
export default function LightingRig() {
  return (
    <>
      <ambientLight intensity={0.35} color="#F5F4F0" />
      <directionalLight
        position={[5, 10, 7]}
        intensity={0.9}
        color="#C8A97E"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-5, 4, -6]} intensity={0.4} color="#F5F4F0" />
    </>
  );
}