"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN, LIGHT } from '../ProjectArtifact';

// Medical scan artifact: translucent stacked scan slices, a glowing
// detection marker, and a rotating wireframe cell.
const CancerArtifact = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const cellRef = useRef<THREE.Mesh>(null);
  const markerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    if (cellRef.current) {
      cellRef.current.rotation.y = state.clock.elapsedTime * 0.6;
      cellRef.current.rotation.x = state.clock.elapsedTime * 0.25;
    }
    if (markerRef.current) {
      const material = markerRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.6 + Math.sin(state.clock.elapsedTime * 3) * 0.4;
    }
  });

  return (
    <group>
      {[-0.14, 0, 0.14].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.55, 0.55]} />
          <meshStandardMaterial
            color={LIGHT}
            transparent
            opacity={0.12}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
      <mesh ref={cellRef} position={[0.08, 0, -0.05]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.7} />
      </mesh>
      <mesh ref={markerRef} position={[0.08, 0.15, -0.05]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={CYAN} transparent />
      </mesh>
    </group>
  );
};

export default CancerArtifact;
