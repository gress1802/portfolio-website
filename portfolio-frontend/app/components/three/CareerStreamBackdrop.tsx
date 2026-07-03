"use client";

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN } from './ProjectArtifact';
import { useReducedMotion } from './useReducedMotion';
import { useWebGLAvailable } from './useWebGLAvailable';

const STREAM_COUNT = 90;
const SPAN = 14;

const Stream = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const speeds = useRef<Float32Array>();

  const positions = useMemo(() => {
    const array = new Float32Array(STREAM_COUNT * 3);
    const spd = new Float32Array(STREAM_COUNT);
    for (let i = 0; i < STREAM_COUNT; i++) {
      array[i * 3] = (Math.random() - 0.5) * 3.5;
      array[i * 3 + 1] = (Math.random() - 0.5) * SPAN;
      array[i * 3 + 2] = (Math.random() - 0.5) * 2;
      spd[i] = 0.3 + Math.random() * 0.5;
    }
    speeds.current = spd;
    return array;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const array = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const spd = speeds.current!;
    for (let i = 0; i < STREAM_COUNT; i++) {
      array[i * 3 + 1] -= delta * spd[i];
      if (array[i * 3 + 1] < -SPAN / 2) {
        array[i * 3 + 1] = SPAN / 2;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={CYAN} size={0.04} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
};

// Vertical particle stream flowing behind the Career Signal timeline —
// suggests continuous data/career flow without competing with the content.
const CareerStreamBackdrop = () => {
  const reducedMotion = useReducedMotion();
  const webGLAvailable = useWebGLAvailable();

  if (!webGLAvailable) return null;

  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Stream reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default CareerStreamBackdrop;
