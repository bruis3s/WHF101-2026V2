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

    FRAMES.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    document.querySelectorAll('link[rel*="icon"]').forEach((el) => el.remove());

    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = FRAMES[0];
    document.head.appendChild(link);

    let frame = 0;
    let timerId: number | null = null;

    const tick = () => {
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
