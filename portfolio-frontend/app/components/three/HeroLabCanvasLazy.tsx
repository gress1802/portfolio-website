"use client";

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

// Isolated lazy wrapper: the explicit ComponentType annotation stops R3F's
// heavy JSX types from leaking into MUI-based files that import this,
// which would otherwise overflow TypeScript's union-type limit (TS2590).
const HeroLabCanvasLazy: ComponentType = dynamic(() => import('./HeroLabCanvas'), {
  ssr: false,
  loading: () => null,
});

export default HeroLabCanvasLazy;
