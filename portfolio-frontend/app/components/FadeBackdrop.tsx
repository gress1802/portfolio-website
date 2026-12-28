"use client";

import { useEffect, useRef, useState } from 'react';

// Wraps a decorative canvas backdrop: mounts it well before it scrolls into
// view (so the chunk loads and the scene initializes off-screen), then fades
// it in smoothly instead of popping.
export default function FadeBackdrop({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const mountObserver = new IntersectionObserver(
      (entries) => {
        // Unmounts again once far away, so only nearby scenes use the GPU.
        entries.forEach((entry) => setMounted(entry.isIntersecting));
      },
      { rootMargin: '700px 0px' }
    );

    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setVisible(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );

    mountObserver.observe(node);
    fadeObserver.observe(node);
    return () => {
      mountObserver.disconnect();
      fadeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transition: 'opacity 1.4s ease',
      }}
    >
      {mounted ? children : null}
    </div>
  );
}
