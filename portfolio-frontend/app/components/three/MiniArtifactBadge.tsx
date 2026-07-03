"use client";

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import AzureArtifact from './artifacts/AzureArtifact';
import CancerArtifact from './artifacts/CancerArtifact';
import BertArtifact from './artifacts/BertArtifact';
import JobSearchArtifact from './artifacts/JobSearchArtifact';
import SalesCopilotArtifact from './artifacts/SalesCopilotArtifact';
import { CYAN } from './ProjectArtifact';
import { useReducedMotion } from './useReducedMotion';
import { useWebGLAvailable } from './useWebGLAvailable';
import type { ProjectId } from '../../data/portfolioData';

const ARTIFACTS: Record<ProjectId, React.ComponentType<{ reducedMotion: boolean }>> = {
  'ai-platform': AzureArtifact,
  'floor-plan-ai': CancerArtifact,
  'servicenow-chatbot': BertArtifact,
  'copilot-search': JobSearchArtifact,
  'sales-copilot': SalesCopilotArtifact,
};

interface SpinnerProps {
  reducedMotion: boolean;
  spinning: boolean;
  Artifact: React.ComponentType<{ reducedMotion: boolean }>;
}

const Spinner = ({ reducedMotion, spinning, Artifact }: SpinnerProps) => {
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y += delta * (spinning ? 1.4 : 0.4);
  });

  return (
    <group ref={ref}>
      <Artifact reducedMotion={reducedMotion} />
    </group>
  );
};

interface MiniArtifactBadgeProps {
  projectId: ProjectId;
  spinning?: boolean;
}

// A tiny per-card 3D badge: renders the same artifact geometry used in the
// hero lab scene, scaled down, so each project card carries its own small
// Three.js integration instead of a flat icon.
const MiniArtifactBadge = ({ projectId, spinning = false }: MiniArtifactBadgeProps) => {
  const reducedMotion = useReducedMotion();
  const webGLAvailable = useWebGLAvailable();
  const Artifact = ARTIFACTS[projectId];

  if (webGLAvailable === false) {
    return (
      <div
        aria-hidden
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: `1px solid ${CYAN}`,
          background: 'rgba(100, 255, 218, 0.08)',
        }}
      />
    );
  }

  return (
    <div style={{ width: '100%', height: '100%' }} aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 1.3], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <pointLight position={[1, 1, 1]} color={CYAN} intensity={2} distance={4} />
          <Spinner reducedMotion={reducedMotion} spinning={spinning} Artifact={Artifact} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default MiniArtifactBadge;
