"use client";

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

const NeuralBackdropLazy: ComponentType = dynamic(() => import('./NeuralBackdrop'), {
  ssr: false,
  loading: () => null,
});

export default NeuralBackdropLazy;
