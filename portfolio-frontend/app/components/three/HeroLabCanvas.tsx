"use client";

import { Suspense, useEffect, useRef, useState } from 'react';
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

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [onScreen, setOnScreen] = useState(true);

  // Stop rendering the scene while it is scrolled out of view.
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => setOnScreen(entry.isIntersecting))
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [webGLAvailable]);

  if (webGLAvailable === null) {
    return null;
  }

  if (!webGLAvailable) {
    return <WebGLFallback />;
  }

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="Interactive 3D project lab. Project links are also available in the Projects section below."
      style={{ width: '100%', height: '100%' }}
    >
      <Canvas
        frameloop={onScreen ? 'always' : 'never'}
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
