"use client";

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMediaQuery, useTheme } from '@mui/material';
import HeroLabScene from './HeroLabScene';
import WebGLFallback from './WebGLFallback';
import { useReducedMotion } from './useReducedMotion';
import { useWebGLAvailable } from './useWebGLAvailable';

const HeroLabCanvas = () => {
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const reducedMotion = useReducedMotion();
  const webGLAvailable = useWebGLAvailable();

  if (webGLAvailable === null) {
    return null;
  }

  if (!webGLAvailable) {
    return <WebGLFallback />;
  }

  return (
    <div
      role="img"
      aria-label="Interactive 3D project lab. Project links are also available in the Projects section below."
      style={{ width: '100%', height: '100%' }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.6, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <HeroLabScene reducedMotion={reducedMotion} mobile={mobile} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroLabCanvas;
