"use client";

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { CYAN, LIGHT } from '../ProjectArtifact';

// Cloud/LLM infrastructure node: connected spheres with a cyan pulse
// traveling between them.
const NODES: [number, number, number][] = [
  [0, 0.22, 0],
  [-0.28, -0.05, 0.1],
  [0.28, -0.02, -0.08],
  [0.05, -0.26, 0.18],
  [-0.1, 0.02, -0.24],
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 4],
  [1, 3],
  [2, 3],
  [1, 4],
];

const AzureArtifact = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const pulseRef = useRef<THREE.Mesh>(null);
  const nodeVectors = useMemo(() => NODES.map((n) => new THREE.Vector3(...n)), []);

  useFrame((state) => {
    if (reducedMotion || !pulseRef.current) return;
    const t = state.clock.elapsedTime * 0.5;
    const edge = EDGES[Math.floor(t) % EDGES.length];
    const progress = t % 1;
    pulseRef.current.position.lerpVectors(nodeVectors[edge[0]], nodeVectors[edge[1]], progress);
  });

  return (
    <group>
      {NODES.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[i === 0 ? 0.1 : 0.06, 16, 16]} />
          <meshStandardMaterial
            color={i === 0 ? CYAN : LIGHT}
            emissive={CYAN}
            emissiveIntensity={i === 0 ? 0.6 : 0.2}
            roughness={0.3}
          />
        </mesh>
      ))}
      {EDGES.map(([a, b], i) => (
        <Line
          key={i}
          points={[NODES[a], NODES[b]]}
          color={CYAN}
          transparent
          opacity={0.35}
          lineWidth={1}
        />
      ))}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color={CYAN} />
      </mesh>
    </group>
  );
};

export default AzureArtifact;
