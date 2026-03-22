'use client';

import { useCallback } from 'react';

/**
 * Mouse-tracking 3D tilt effect for cards.
 * Usage: apply onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
 * and style={{ transformStyle: 'preserve-3d', perspective: '800px' }} on containers.
 */
export function useTilt3D(intensity: number = 4) {
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -intensity;
      const rotateY = ((x - centerX) / centerX) * intensity;

      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      el.style.transition = 'transform 0.15s ease';

      // Move the inner glow
      const glowX = (x / rect.width) * 100;
      const glowY = (y / rect.height) * 100;
      el.style.setProperty('--glow-x', `${glowX}%`);
      el.style.setProperty('--glow-y', `${glowY}%`);
    },
    [intensity]
  );

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  }, []);

  return { handleMouseMove, handleMouseLeave };
}
