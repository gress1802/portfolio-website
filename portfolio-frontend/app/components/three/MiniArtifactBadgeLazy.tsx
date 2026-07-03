"use client";

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import type { ProjectId } from '../../data/portfolioData';

interface MiniArtifactBadgeProps {
  projectId: ProjectId;
  spinning?: boolean;
}

// Isolated lazy wrapper (see HeroLabCanvasLazy for why this indirection
// exists): keeps R3F's JSX types from leaking into MUI-heavy card files and
// keeps the Three.js bundle out of the initial Projects section load.
const MiniArtifactBadgeLazy: ComponentType<MiniArtifactBadgeProps> = dynamic(
  () => import('./MiniArtifactBadge'),
  { ssr: false, loading: () => null }
);

export default MiniArtifactBadgeLazy;
