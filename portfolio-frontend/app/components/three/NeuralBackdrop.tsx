"use client";

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { CYAN, MUTED } from './ProjectArtifact';
import { useReducedMotion } from './useReducedMotion';
import { useWebGLAvailable } from './useWebGLAvailable';

const NODE_COUNT = 26;
const CONNECT_DISTANCE = 2.2;

const Network = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, edges } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 7,
          (Math.random() - 0.5) * 4.5,
          (Math.random() - 0.5) * 3
        )
      );
    }
    const lines: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < CONNECT_DISTANCE) {
          lines.push([pts[i], pts[j]]);
        }
      }
    }
    return { nodes: pts, edges: lines };
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.03;
  });

  return (
    <group ref={groupRef}>
      {edges.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color={CYAN} transparent opacity={0.08} lineWidth={1} />
      ))}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshBasicMaterial color={i % 5 === 0 ? CYAN : MUTED} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
};

// Faint decorative neural-network canvas for the About section — non
// interactive, purely atmospheric, sits behind the readable text.
const NeuralBackdrop = () => {
  const reducedMotion = useReducedMotion();
  const webGLAvailable = useWebGLAvailable();

  if (!webGLAvailable) return null;

  return (
    <div
      aria-hidden
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Network reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default NeuralBackdrop;
