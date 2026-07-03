"use client";

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

const ContactOrbBackdropLazy: ComponentType = dynamic(() => import('./ContactOrbBackdrop'), {
  ssr: false,
  loading: () => null,
});

export default ContactOrbBackdropLazy;
