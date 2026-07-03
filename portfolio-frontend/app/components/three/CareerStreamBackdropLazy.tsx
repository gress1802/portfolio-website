"use client";

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

const CareerStreamBackdropLazy: ComponentType = dynamic(() => import('./CareerStreamBackdrop'), {
  ssr: false,
  loading: () => null,
});

export default CareerStreamBackdropLazy;
