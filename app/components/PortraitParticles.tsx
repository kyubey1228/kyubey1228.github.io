"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Points } from "three";

type ParticleData = {
  positions: Float32Array;
  colors: Float32Array;
};

function PointPortrait({ data }: { data: ParticleData }) {
  const pointsRef = useRef<Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const targetRotationY = state.pointer.x * 0.22;
    const targetRotationX = -state.pointer.y * 0.08;

    pointsRef.current.rotation.y +=
      (targetRotationY - pointsRef.current.rotation.y) * 0.045;
    pointsRef.current.rotation.x +=
      (targetRotationX - pointsRef.current.rotation.x) * 0.045;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.92}
        depthWrite={false}
      />
    </points>
  );
}

export default function PortraitParticles() {
  const [data, setData] = useState<ParticleData | null>(null);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();

    image.onload = () => {
      const width = 180;
      const height = 270;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { willReadFrequently: true });

      if (!context) return;

      canvas.width = width;
      canvas.height = height;
      context.drawImage(image, 0, 0, width, height);
      const pixels = context.getImageData(0, 0, width, height).data;
      const positions: number[] = [];
      const colors: number[] = [];

      for (let y = 0; y < height; y += 2) {
        for (let x = 0; x < width; x += 2) {
          const pixelIndex = (y * width + x) * 4;
          const red = pixels[pixelIndex];
          const green = pixels[pixelIndex + 1];
          const blue = pixels[pixelIndex + 2];
          const brightness = (red + green + blue) / 3;

          if (brightness < 24) continue;

          const seed = Math.sin((x + 1) * (y + 1) * 0.17);
          positions.push(
            (x / width - 0.5) * 2.7,
            (0.5 - y / height) * 4.05,
            (brightness / 255) * 0.28 + seed * 0.035,
          );
          colors.push(red / 255, green / 255, blue / 255);
        }
      }

      if (!cancelled) {
        setData({
          positions: new Float32Array(positions),
          colors: new Float32Array(colors),
        });
      }
    };

    image.src = "/images/fumina-particle-portrait-smile.png";
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="particle-scene about-particles"
      role="img"
      aria-label="赤い髪のFumina Araiを表現したインタラクティブな粒子ポートレート"
    >
      <Canvas camera={{ position: [0, 0, 4.4], fov: 48 }} dpr={[1, 1.5]}>
        {data && <PointPortrait data={data} />}
      </Canvas>
    </div>
  );
}
