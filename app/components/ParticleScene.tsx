"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Points } from "three";

type SceneVariant = "cloud" | "portrait" | "ring";

function random(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function makePositions(variant: SceneVariant, count: number) {
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const a = random(index + 1) * Math.PI * 2;
    const b = random(index + 31) * Math.PI;
    const noise = random(index + 71);
    let x = 0;
    let y = 0;
    let z = 0;

    if (variant === "ring") {
      const radius = 1.72 + (noise - 0.5) * 0.26;
      x = Math.cos(a) * radius;
      y = Math.sin(a) * radius;
      z = (random(index + 12) - 0.5) * 0.42;
      if (index % 5 === 0) {
        x *= 1 + random(index + 4) * 0.55;
        y *= 1 + random(index + 5) * 0.55;
      }
    } else if (variant === "portrait") {
      const isHead = index < count * 0.38;
      if (isHead) {
        x = Math.sin(b) * Math.cos(a) * 0.72;
        y = Math.cos(b) * 0.92 + 0.95;
        z = Math.sin(b) * Math.sin(a) * 0.62;
      } else {
        const torsoY = random(index + 9) * 2.25 - 1.55;
        const width = 1.55 - (torsoY + 1.55) * 0.32;
        x = (random(index + 13) - 0.5) * width * 2;
        y = torsoY;
        z = (random(index + 17) - 0.5) * 0.7;
      }
      x += (random(index + 80) - 0.5) * 0.08;
      y += (random(index + 90) - 0.5) * 0.08;
    } else {
      const radius = 0.6 + random(index + 2) * 2.45;
      x = Math.cos(a) * radius + (random(index + 3) - 0.5) * 1.3;
      y = Math.sin(a) * radius * 0.52 + Math.sin(a * 3) * 0.5;
      z = (random(index + 6) - 0.5) * 2.2;
    }

    positions[index * 3] = x;
    positions[index * 3 + 1] = y;
    positions[index * 3 + 2] = z;
  }

  return positions;
}

function Particles({ variant }: { variant: SceneVariant }) {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => makePositions(variant, variant === "cloud" ? 3400 : 4400), [variant]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (variant === "portrait" ? 0.025 : 0.04);
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.025;
    ref.current.position.x += (state.pointer.x * 0.1 - ref.current.position.x) * 0.018;
  });

  return (
    <points ref={ref} rotation={variant === "cloud" ? [-0.2, 0, -0.35] : [0, 0, 0]}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color="#b6d2ff" size={variant === "portrait" ? 0.018 : 0.02} sizeAttenuation transparent opacity={0.88} depthWrite={false} />
    </points>
  );
}

export default function ParticleScene({ variant, className = "" }: { variant: SceneVariant; className?: string }) {
  return (
    <div className={`particle-scene ${className}`} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.3], fov: 48 }} dpr={[1, 1.5]}>
        <Particles variant={variant} />
      </Canvas>
    </div>
  );
}
