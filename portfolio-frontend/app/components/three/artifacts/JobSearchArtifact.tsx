"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN, LIGHT, MUTED } from '../ProjectArtifact';

// Search radar artifact: a magnifying-glass ring over a network of result
// nodes, with a search pulse orbiting the ring.
const RESULT_NODES: [number, number, number][] = [
  [-0.2, -0.05, 0.12],
  [0.15, 0.1, 0.1],
  [0.05, -0.18, -0.1],
  [-0.1, 0.15, -0.12],
  [0.22, -0.08, 0.02],
];

const JobSearchArtifact = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !pulseRef.current) return;
    const t = state.clock.elapsedTime * 1.5;
    pulseRef.current.position.set(Math.cos(t) * 0.28, Math.sin(t) * 0.28, 0.05);
  });

  return (
    <group rotation={[0.2, -0.3, 0]}>
      <mesh position={[0, 0, 0.05]}>
        <torusGeometry args={[0.28, 0.025, 12, 40]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0.28, -0.3, 0.05]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.025, 0.025, 0.22, 10]} />
        <meshStandardMaterial color={MUTED} roughness={0.4} />
      </mesh>
      {RESULT_NODES.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color={LIGHT} emissive={CYAN} emissiveIntensity={0.3} />
        </mesh>
      ))}
      <mesh ref={pulseRef} position={[0.28, 0, 0.05]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={CYAN} />
      </mesh>
    </group>
  );
};

export default JobSearchArtifact;
