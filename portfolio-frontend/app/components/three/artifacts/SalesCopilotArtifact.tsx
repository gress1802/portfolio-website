"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { CYAN, LIGHT, PAPER } from '../ProjectArtifact';

// Sales RAG copilot artifact: a chat bubble with pulsing "typing" dots and a
// small document orbiting it, representing document-grounded generation.
const SalesCopilotArtifact = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const docRef = useRef<THREE.Mesh>(null);
  const dotsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    if (docRef.current) {
      const t = state.clock.elapsedTime * 0.6;
      docRef.current.position.set(Math.cos(t) * 0.32, 0.15 + Math.sin(t * 0.7) * 0.05, Math.sin(t) * 0.32);
      docRef.current.rotation.y = -t;
    }
    if (dotsRef.current) {
      dotsRef.current.children.forEach((dot, i) => {
        const scale = 0.6 + Math.abs(Math.sin(state.clock.elapsedTime * 3 + i * 0.6)) * 0.6;
        dot.scale.setScalar(scale);
      });
    }
  });

  return (
    <group rotation={[0, -0.3, 0]}>
      <RoundedBox args={[0.5, 0.32, 0.06]} radius={0.06} smoothness={4} position={[0, 0.03, 0]}>
        <meshStandardMaterial color={PAPER} transparent opacity={0.9} roughness={0.4} />
      </RoundedBox>
      <mesh position={[-0.12, -0.16, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.04, 0.07, 3]} />
        <meshStandardMaterial color={PAPER} transparent opacity={0.9} roughness={0.4} />
      </mesh>
      <group ref={dotsRef} position={[0, 0.03, 0.04]}>
        {[-0.12, 0, 0.12].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>
      <mesh ref={docRef} position={[0.32, 0.15, 0]}>
        <planeGeometry args={[0.13, 0.17]} />
        <meshStandardMaterial color={LIGHT} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export default SalesCopilotArtifact;
