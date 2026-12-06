"use client";

// Placeholder building blocks rigged for later scroll-driven animation.
export default function BuildingScrollRig() {
  return (
    <group>
      <mesh position={[-3, 0, 0]}>
        <boxGeometry args={[2, 5, 2]} />
        <meshStandardMaterial color="#C8A97E" transparent={false} opacity={1} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 8, 2]} />
        <meshStandardMaterial
          color="#F5F4F0"
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh position={[3, 0, 0]}>
        <boxGeometry args={[2, 3, 2]} />
        <meshStandardMaterial color="#0D0E10" transparent={false} opacity={1} />
      </mesh>
    </group>
  );
}