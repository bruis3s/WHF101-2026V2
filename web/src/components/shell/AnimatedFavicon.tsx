'use client';

import { useEffect } from 'react';

const FRAMES = Array.from(
  { length: 9 },
  (_, i) => `/favicon/frame-${String(i + 1).padStart(2, '0')}.png`
);
const FRAME_INTERVAL_MS = 500; // 2 fps (stays under Chrome favicon repaint throttle)

export function AnimatedFavicon() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;
    let timerId: number | null = null;
    let dataUrls: string[] = [];
    let frame = 0;

    // Remove existing static icon links so Chrome uses our single dynamic <link rel="icon">
    document.querySelectorAll('link[rel*="icon"]').forEach((el) => el.remove());

    let link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = FRAMES[0];
    document.head.appendChild(link);

    const tick = () => {
      if (dataUrls.length === 0) return;
      const next = document.createElement('link');
      next.rel = 'icon';
      next.type = 'image/png';
      next.href = dataUrls[frame];
      link.replaceWith(next);
      link = next;
      frame = (frame + 1) % dataUrls.length;
    };

    const start = () => {
      if (timerId !== null || document.hidden || dataUrls.length === 0) return;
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

    // Convert all frames to PNG data URLs once so Chrome repaints reliably without cache hits
    Promise.all(
      FRAMES.map(
        (src) =>
          new Promise<string>((resolve) => {
            const img = new window.Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = 64;
              canvas.height = 64;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.drawImage(img, 0, 0, 64, 64);
                resolve(canvas.toDataURL('image/png'));
              } else {
                resolve(src);
              }
            };
            img.onerror = () => resolve(src);
            img.src = src;
          })
      )
    ).then((urls) => {
      if (cancelled) return;
      dataUrls = urls;
      start();
    });

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return null;
}
