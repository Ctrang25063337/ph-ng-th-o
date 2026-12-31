import React, { useEffect, useRef } from 'react';

const SPARKLE_COLORS = [
  '#F7C948', // Jake golden yellow
  '#F38FB2', // PB bubblegum pink
  '#4CC6B5', // BMO mint teal
  '#6DC2E8', // Finn sky blue
  '#C593E8', // LSP lavender
  '#FF8A65', // Warm coral
];

/**
 * Global GPU-accelerated 4-point star sparkle trail on pointer move
 * and joyful radial star burst on pointer click.
 * Uses direct DOM particles so React never re-renders at 60fps.
 */
export const StarSparkleEffect: React.FC = () => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let lastTrailAt = 0;

    const spawnStar = (
      x: number,
      y: number,
      options: {
        size: number;
        dx: number;
        dy: number;
        duration: number;
        rotate: number;
        color: string;
        isBurst?: boolean;
      }
    ) => {
      const svgNS = 'http://www.w3.org/2000/svg';
      const el = document.createElementNS(svgNS, 'svg');
      el.setAttribute('viewBox', '0 0 24 24');
      el.setAttribute('width', String(options.size));
      el.setAttribute('height', String(options.size));
      el.style.position = 'fixed';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.marginLeft = `${-options.size / 2}px`;
      el.style.marginTop = `${-options.size / 2}px`;
      el.style.pointerEvents = 'none';
      el.style.willChange = 'transform, opacity';
      el.style.filter = `drop-shadow(0 0 ${options.isBurst ? 6 : 4}px ${options.color}99)`;

      const path = document.createElementNS(svgNS, 'path');
      // Crisp 4-point twinkling star silhouette
      path.setAttribute(
        'd',
        'M12 1 C13.2 7.5 16.5 10.8 23 12 C16.5 13.2 13.2 16.5 12 23 C10.8 16.5 7.5 13.2 1 12 C7.5 10.8 10.8 7.5 12 1 Z'
      );
      path.setAttribute('fill', options.color);
      el.appendChild(path);

      // Tiny inner white glint for extra sparkle crispness
      const glint = document.createElementNS(svgNS, 'circle');
      glint.setAttribute('cx', '12');
      glint.setAttribute('cy', '12');
      glint.setAttribute('r', '2.1');
      glint.setAttribute('fill', '#FFFDF5');
      el.appendChild(glint);

      layer.appendChild(el);

      const anim = el.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(0px, 0px, 0) scale(0.25) rotate(0deg)`,
          },
          {
            opacity: 1,
            transform: `translate3d(${options.dx * 0.35}px, ${options.dy * 0.35}px, 0) scale(1.15) rotate(${options.rotate * 0.4}deg)`,
            offset: 0.25,
          },
          {
            opacity: 0,
            transform: `translate3d(${options.dx}px, ${options.dy}px, 0) scale(0.15) rotate(${options.rotate}deg)`,
          },
        ],
        {
          duration: options.duration,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );

      anim.onfinish = () => {
        el.remove();
      };
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastTrailAt < 52) return;
      lastTrailAt = now;

      const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      const jitterX = (Math.random() - 0.5) * 14;
      const jitterY = (Math.random() - 0.5) * 14;
      spawnStar(e.clientX + jitterX, e.clientY + jitterY, {
        size: 10 + Math.random() * 9,
        dx: (Math.random() - 0.5) * 26,
        dy: -16 - Math.random() * 20,
        duration: 620 + Math.random() * 220,
        rotate: (Math.random() > 0.5 ? 1 : -1) * (50 + Math.random() * 90),
        color,
      });
    };

    const handleDown = (e: PointerEvent) => {
      const count = 9;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const distance = 30 + Math.random() * 34;
        const color = SPARKLE_COLORS[(i + Math.floor(Math.random() * SPARKLE_COLORS.length)) % SPARKLE_COLORS.length];
        spawnStar(e.clientX, e.clientY, {
          size: 11 + Math.random() * 11,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 8,
          duration: 680 + Math.random() * 260,
          rotate: (i % 2 === 0 ? 1 : -1) * (90 + Math.random() * 90),
          color,
          isBurst: true,
        });
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden no-print"
    />
  );
};
