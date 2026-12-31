import React, { useEffect, useRef } from 'react';

const SVG_NS = 'http://www.w3.org/2000/svg';

const SPARKLE_COLORS = [
  '#FFF5FA',
  '#FFD1E6',
  '#F6C86E',
  '#F58CB8',
  '#E9A7F0',
];

const PETAL_GRADIENTS = [
  { id: 'sakura-trail-g0', stops: ['#FFF9FC', '#FFC2DC', '#F075AB'] },
  { id: 'sakura-trail-g1', stops: ['#FFFFFF', '#FFDAE9', '#F898C0'] },
  { id: 'sakura-trail-g2', stops: ['#FFF8EF', '#FFD0E3', '#E8689E'] },
  { id: 'sakura-trail-g3', stops: ['#FFF6FD', '#F5C4EA', '#D880C6'] },
];

const PETAL_GLOWS = ['#F58CB8', '#FFB5D5', '#F7A1C4', '#E597DC'];

/**
 * Interactive cherry blossom (sakura) petal & sparkle cursor effect.
 * - Pointer move: trails fluttering sakura petals and twinkling star glints.
 * - Click / tap: bursts a soft pink ripple halo, radiating petals, and sparkles.
 * - Press & hold ("dí vào"): continuously blooms sparkling sakura petals under the pointer.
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
    let lastTrailX = -999;
    let lastTrailY = -999;
    let trailCounter = 0;

    let isHolding = false;
    let holdX = 0;
    let holdY = 0;
    let holdTimer: number | null = null;
    let activeCount = 0;
    const MAX_PARTICLES = 95;

    const track = (el: HTMLElement | SVGElement, anim: Animation) => {
      activeCount += 1;
      const done = () => {
        el.remove();
        activeCount = Math.max(0, activeCount - 1);
      };
      anim.onfinish = done;
      anim.oncancel = done;
    };

    const spawnRipple = (x: number, y: number, size = 56) => {
      if (activeCount >= MAX_PARTICLES) return;
      const ring = document.createElement('div');
      ring.style.position = 'fixed';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      ring.style.marginLeft = `${-size / 2}px`;
      ring.style.marginTop = `${-size / 2}px`;
      ring.style.borderRadius = '9999px';
      ring.style.pointerEvents = 'none';
      ring.style.border = '1.5px solid rgba(242, 121, 174, 0.7)';
      ring.style.background =
        'radial-gradient(circle, rgba(255, 224, 238, 0.45) 0%, rgba(255, 200, 226, 0.14) 55%, rgba(255, 200, 226, 0) 75%)';
      ring.style.willChange = 'transform, opacity';
      layer.appendChild(ring);

      const anim = ring.animate(
        [
          { opacity: 0.9, transform: 'scale(0.25)' },
          { opacity: 0, transform: 'scale(1.65)' },
        ],
        {
          duration: 540,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );
      track(ring, anim);
    };

    const spawnPetal = (
      x: number,
      y: number,
      options: {
        size: number;
        dx: number;
        dy: number;
        duration: number;
        startRotate: number;
        endRotate: number;
        swayX: number;
        withGlint?: boolean;
        gradIndex?: number;
      }
    ) => {
      if (activeCount >= MAX_PARTICLES) return;

      const idx =
        options.gradIndex !== undefined
          ? options.gradIndex % PETAL_GRADIENTS.length
          : Math.floor(Math.random() * PETAL_GRADIENTS.length);
      const grad = PETAL_GRADIENTS[idx];
      const glow = PETAL_GLOWS[idx];

      const w = options.size;
      const h = Math.round(options.size * 1.15);

      const el = document.createElementNS(SVG_NS, 'svg');
      el.setAttribute('viewBox', '0 0 28 32');
      el.setAttribute('width', String(w));
      el.setAttribute('height', String(h));
      el.style.position = 'fixed';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.marginLeft = `${-w / 2}px`;
      el.style.marginTop = `${-h / 2}px`;
      el.style.pointerEvents = 'none';
      el.style.willChange = 'transform, opacity';
      el.style.filter = `drop-shadow(0 0 5px ${glow}CC) drop-shadow(0 0 2px rgba(255,255,255,0.85))`;

      const petal = document.createElementNS(SVG_NS, 'path');
      petal.setAttribute(
        'd',
        'M14 28.5 C6.8 22.2, 2.2 14.2, 5.4 7.4 C7.4 3.2, 11.2 3.0, 13.4 6.6 Q14 7.6 14.6 6.6 C16.8 3.0, 20.6 3.2, 22.6 7.4 C25.8 14.2, 21.2 22.2, 14 28.5 Z'
      );
      petal.setAttribute('fill', `url(#${grad.id})`);
      el.appendChild(petal);

      const vein = document.createElementNS(SVG_NS, 'path');
      vein.setAttribute('d', 'M14 25.2 C12.6 19.2, 12.2 13.8, 13.8 9.2');
      vein.setAttribute('stroke', '#FFFFFF');
      vein.setAttribute('stroke-opacity', '0.62');
      vein.setAttribute('stroke-width', '1');
      vein.setAttribute('stroke-linecap', 'round');
      vein.setAttribute('fill', 'none');
      el.appendChild(vein);

      if (options.withGlint !== false) {
        const glint = document.createElementNS(SVG_NS, 'path');
        glint.setAttribute(
          'd',
          'M18.6 8.2 L19.2 10.2 L21.2 10.8 L19.2 11.4 L18.6 13.4 L18.0 11.4 L16.0 10.8 L18.0 10.2 Z'
        );
        glint.setAttribute('fill', '#FFFDF5');
        glint.setAttribute('opacity', '0.96');
        el.appendChild(glint);
      }

      layer.appendChild(el);

      const midRotate = options.startRotate + (options.endRotate - options.startRotate) * 0.45;

      const anim = el.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(0, 0, 0) scale(0.28) rotate(${options.startRotate}deg)`,
          },
          {
            opacity: 0.98,
            transform: `translate3d(${options.dx * 0.32 + options.swayX}px, ${options.dy * 0.25}px, 0) scale(1.06) rotate(${midRotate}deg) scaleX(0.92)`,
            offset: 0.22,
          },
          {
            opacity: 0.88,
            transform: `translate3d(${options.dx * 0.68 - options.swayX * 0.6}px, ${options.dy * 0.62}px, 0) scale(0.96) rotate(${midRotate + (options.endRotate - midRotate) * 0.5}deg) scaleX(0.68)`,
            offset: 0.62,
          },
          {
            opacity: 0,
            transform: `translate3d(${options.dx}px, ${options.dy}px, 0) scale(0.32) rotate(${options.endRotate}deg)`,
          },
        ],
        {
          duration: options.duration,
          easing: 'cubic-bezier(0.22, 0.88, 0.36, 1)',
          fill: 'forwards',
        }
      );

      track(el, anim);
    };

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
      }
    ) => {
      if (activeCount >= MAX_PARTICLES) return;

      const el = document.createElementNS(SVG_NS, 'svg');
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
      el.style.filter = `drop-shadow(0 0 5px ${options.color}DD)`;

      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute(
        'd',
        'M12 1 C13.2 7.5 16.5 10.8 23 12 C16.5 13.2 13.2 16.5 12 23 C10.8 16.5 7.5 13.2 1 12 C7.5 10.8 10.8 7.5 12 1 Z'
      );
      path.setAttribute('fill', options.color);
      el.appendChild(path);

      const glint = document.createElementNS(SVG_NS, 'circle');
      glint.setAttribute('cx', '12');
      glint.setAttribute('cy', '12');
      glint.setAttribute('r', '2.1');
      glint.setAttribute('fill', '#FFFFFF');
      el.appendChild(glint);

      layer.appendChild(el);

      const anim = el.animate(
        [
          { opacity: 0, transform: 'translate3d(0,0,0) scale(0.2) rotate(0deg)' },
          {
            opacity: 0.98,
            transform: `translate3d(${options.dx * 0.42}px, ${options.dy * 0.42}px, 0) scale(1.12) rotate(${options.rotate * 0.42}deg)`,
            offset: 0.28,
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

      track(el, anim);
    };

    const spawnBurst = (x: number, y: number, petalCount: number, starCount: number) => {
      spawnRipple(x, y, 54);

      for (let i = 0; i < petalCount; i++) {
        const angle = (Math.PI * 2 * i) / petalCount + (Math.random() - 0.5) * 0.35;
        const dist = 30 + Math.random() * 44;
        const dir = i % 2 === 0 ? 1 : -1;
        spawnPetal(x, y, {
          size: 13 + Math.random() * 10,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist + 22 + Math.random() * 24,
          duration: 850 + Math.random() * 420,
          startRotate: (Math.random() - 0.5) * 90,
          endRotate: (Math.random() - 0.5) * 90 + dir * (135 + Math.random() * 120),
          swayX: dir * (6 + Math.random() * 10),
          withGlint: i % 2 === 0 || Math.random() > 0.35,
          gradIndex: i,
        });
      }

      for (let i = 0; i < starCount; i++) {
        const angle = (Math.PI * 2 * i) / starCount + 0.22 + (Math.random() - 0.5) * 0.3;
        const dist = 20 + Math.random() * 38;
        const color = SPARKLE_COLORS[i % SPARKLE_COLORS.length];
        spawnStar(x, y, {
          size: 8 + Math.random() * 9,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 8,
          duration: 560 + Math.random() * 260,
          rotate: i % 2 === 0 ? 115 : -115,
          color,
        });
      }
    };

    const spawnHoldBloom = () => {
      if (!isHolding) return;
      const spreadAngle = Math.random() * Math.PI * 2;
      const spreadDist = 8 + Math.random() * 28;
      const dir = Math.random() > 0.5 ? 1 : -1;

      spawnPetal(
        holdX + (Math.random() - 0.5) * 14,
        holdY + (Math.random() - 0.5) * 14,
        {
          size: 13 + Math.random() * 11,
          dx: Math.cos(spreadAngle) * spreadDist,
          dy: Math.sin(spreadAngle) * spreadDist + 28 + Math.random() * 32,
          duration: 900 + Math.random() * 480,
          startRotate: (Math.random() - 0.5) * 110,
          endRotate: dir * (150 + Math.random() * 130),
          swayX: dir * (8 + Math.random() * 12),
          withGlint: true,
        }
      );

      spawnStar(
        holdX + (Math.random() - 0.5) * 26,
        holdY + (Math.random() - 0.5) * 26,
        {
          size: 7 + Math.random() * 8,
          dx: (Math.random() - 0.5) * 34,
          dy: -10 - Math.random() * 22,
          duration: 520 + Math.random() * 260,
          rotate: dir * 105,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        }
      );
    };

    const stopHold = () => {
      isHolding = false;
      if (holdTimer !== null) {
        window.clearInterval(holdTimer);
        holdTimer = null;
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (isHolding) {
        holdX = e.clientX;
        holdY = e.clientY;
      }

      if (e.pointerType === 'touch' && !isHolding) return;

      const now = performance.now();
      const distMoved = Math.hypot(e.clientX - lastTrailX, e.clientY - lastTrailY);
      if (now - lastTrailAt < 52 && distMoved < 26) return;

      lastTrailAt = now;
      lastTrailX = e.clientX;
      lastTrailY = e.clientY;
      trailCounter += 1;

      const dir = trailCounter % 2 === 0 ? 1 : -1;
      spawnPetal(
        e.clientX + (Math.random() - 0.5) * 12,
        e.clientY + (Math.random() - 0.5) * 10,
        {
          size: 11 + Math.random() * 9,
          dx: dir * (10 + Math.random() * 18),
          dy: 22 + Math.random() * 28,
          duration: 820 + Math.random() * 380,
          startRotate: (Math.random() - 0.5) * 80,
          endRotate: dir * (120 + Math.random() * 100),
          swayX: dir * (5 + Math.random() * 9),
          withGlint: trailCounter % 2 === 0,
        }
      );

      if (trailCounter % 2 === 1 || isHolding) {
        const color = SPARKLE_COLORS[trailCounter % SPARKLE_COLORS.length];
        spawnStar(
          e.clientX + (Math.random() - 0.5) * 18,
          e.clientY + (Math.random() - 0.5) * 18,
          {
            size: 7 + Math.random() * 7,
            dx: (Math.random() - 0.5) * 20,
            dy: -10 - Math.random() * 16,
            duration: 540 + Math.random() * 220,
            rotate: -dir * 80,
            color,
          }
        );
      }
    };

    const handleDown = (e: PointerEvent) => {
      holdX = e.clientX;
      holdY = e.clientY;
      isHolding = true;

      spawnBurst(e.clientX, e.clientY, 7, 6);

      if (holdTimer !== null) window.clearInterval(holdTimer);
      holdTimer = window.setInterval(spawnHoldBloom, 80);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', stopHold, { passive: true });
    window.addEventListener('pointercancel', stopHold, { passive: true });
    window.addEventListener('blur', stopHold);

    return () => {
      stopHold();
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', stopHold);
      window.removeEventListener('pointercancel', stopHold);
      window.removeEventListener('blur', stopHold);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden no-print"
    >
      {/* Shared sakura linear gradients for lightweight DOM particles */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          {PETAL_GRADIENTS.map((g) => (
            <linearGradient key={g.id} id={g.id} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={g.stops[0]} />
              <stop offset="48%" stopColor={g.stops[1]} />
              <stop offset="100%" stopColor={g.stops[2]} />
            </linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
};
