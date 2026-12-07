'use client';

import { useEffect } from 'react';

const FRAMES = Array.from(
  { length: 9 },
  (_, i) => `/favicon/frame-${String(i + 1).padStart(2, '0')}.png`
);
const FRAME_INTERVAL_MS = 250; // 4 fps stop-motion turntable

export function AnimatedFavicon() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Preload all frames so swaps are instant
    FRAMES.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"][data-animated="true"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.dataset.animated = 'true';
      document.head.appendChild(link);
    }

    let frame = 0;
    let timerId: number | null = null;

    const tick = () => {
      if (!link) return;
      link.href = FRAMES[frame];
      frame = (frame + 1) % FRAMES.length;
    };

    const start = () => {
      if (timerId !== null || document.hidden) return;
      tick();
      timerId = window.setInterval(tick, FRAME_INTERVAL_MS);
    };

    const stop = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return null;
}
