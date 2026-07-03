"use client";

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN } from './ProjectArtifact';
import { useReducedMotion } from './useReducedMotion';
import { useWebGLAvailable } from './useWebGLAvailable';

const Orb = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x += delta * 0.05;
    }
    if (innerRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
      innerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.25} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.4, 0]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

// Slow-rotating wireframe orb behind the contact panel — a quiet signature
// moment to close the page out on, echoing the hero's central artifact.
const ContactOrbBackdrop = () => {
  const reducedMotion = useReducedMotion();
  const webGLAvailable = useWebGLAvailable();

  if (!webGLAvailable) return null;

  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Orb reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ContactOrbBackdrop;
