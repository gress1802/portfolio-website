"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN, LIGHT, PAPER } from '../ProjectArtifact';

// Document summarization artifact: a floating document stack whose text
// lines collapse into one glowing summary strip below.
const TEXT_LINES: [number, number][] = [
  [0.13, 0.3],
  [0.05, 0.36],
  [-0.03, 0.28],
  [-0.11, 0.34],
];

const BertArtifact = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const summaryRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !summaryRef.current) return;
    const material = summaryRef.current.material as THREE.MeshStandardMaterial;
    material.emissiveIntensity = 0.7 + Math.sin(state.clock.elapsedTime * 2) * 0.4;
  });

  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 0.05, 0.1 + i * 0.035, -i * 0.05]}>
          <boxGeometry args={[0.42, 0.02, 0.55]} />
          <meshStandardMaterial color={PAPER} roughness={0.4} />
        </mesh>
      ))}
      {TEXT_LINES.map(([z, width], i) => (
        <mesh key={i} position={[0.11, 0.19, -0.1 + z]}>
          <boxGeometry args={[width, 0.005, 0.03]} />
          <meshStandardMaterial color={LIGHT} emissive={LIGHT} emissiveIntensity={0.15} />
        </mesh>
      ))}
      <mesh ref={summaryRef} position={[0, -0.18, 0]}>
        <boxGeometry args={[0.4, 0.015, 0.09]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.7} />
      </mesh>
      {[-0.12, 0, 0.12].map((x, i) => (
        <mesh key={i} position={[x, -0.05, 0.1]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
};

export default BertArtifact;
