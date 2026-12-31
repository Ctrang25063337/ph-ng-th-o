import React from 'react';

const STARS = [
  { x: '7%', y: '16%', s: 13, delay: '0s', opacity: 0.85, color: 'text-[#F6C86E]' },
  { x: '16%', y: '34%', s: 9, delay: '0.8s', opacity: 0.72, color: 'text-white' },
  { x: '12%', y: '70%', s: 11, delay: '1.5s', opacity: 0.76, color: 'text-[#FFD1E6]' },
  { x: '84%', y: '14%', s: 14, delay: '0.4s', opacity: 0.88, color: 'text-[#F6C86E]' },
  { x: '91%', y: '38%', s: 10, delay: '1.2s', opacity: 0.76, color: 'text-white' },
  { x: '87%', y: '76%', s: 13, delay: '0.6s', opacity: 0.8, color: 'text-[#FFE2EE]' },
  { x: '5%', y: '84%', s: 10, delay: '1.9s', opacity: 0.78, color: 'text-[#F6C86E]' },
  { x: '74%', y: '88%', s: 8, delay: '1.1s', opacity: 0.7, color: 'text-white' },
];

const PETALS = [
  { left: '8%', size: 12, duration: '14s', delay: '0s', fill: '#FFB3D1' },
  { left: '22%', size: 10, duration: '17s', delay: '3s', fill: '#FFC9DF' },
  { left: '38%', size: 14, duration: '15s', delay: '6s', fill: '#FFA5C8' },
  { left: '56%', size: 11, duration: '18s', delay: '1.5s', fill: '#FFD6E7' },
  { left: '72%', size: 13, duration: '16s', delay: '4.5s', fill: '#FFB9D6' },
  { left: '88%', size: 10, duration: '19s', delay: '2s', fill: '#FFC2DC' },
];

/**
 * Enchanted fairytale sky backdrop using the user's chosen light & dark images:
 * - Light mode: pastel pink, peach & sky-blue clouds with sparkling stars (IMG_4240)
 * - Dark mode: dreamy starry indigo-lavender night sky (IMG_4239)
 * Paired with soft translucent veils, falling sakura petals, and twinkling fairy stars.
 */
export const PastelBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Light mode pastel cloud & star sky backdrop */}
      <img
        src="/assets/aistudio/IMG_4240_2ae8b4aa.JPG"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-92 dark:opacity-0 transition-opacity duration-700"
      />

      {/* Dark mode starry night sky backdrop */}
      <img
        src="/assets/aistudio/IMG_4239_bb399f80.JPG"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 dark:opacity-92 transition-opacity duration-700"
      />

      {/* Very gentle translucent veil so both sky illustrations stay clear while keeping text readable */}
      <div
        className="absolute inset-0 transition-colors duration-500
          bg-gradient-to-b from-white/18 via-[#FFF6FA]/14 to-[#F8E2EE]/22
          dark:from-[#0C1028]/24 dark:via-[#161534]/18 dark:to-[#1B1230]/28"
      />

      {/* Subtle glowing rose & peach aura pools */}
      <div className="absolute -top-24 -left-20 w-[50vw] h-[50vw] rounded-full bg-[#FFC2DC]/45 blur-3xl dark:bg-[#B24178]/20" />
      <div className="absolute bottom-[-12vw] right-[-6vw] w-[52vw] h-[44vw] rounded-full bg-[#F6B4D2]/40 blur-3xl dark:bg-[#7A357A]/22" />

      {/* Gently falling sakura petals */}
      <div className="sakura-petal-layer absolute inset-0 overflow-hidden no-print">
        {PETALS.map((p, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
            className="absolute -top-6 animate-petal-fall opacity-75"
          >
            <path
              fill={p.fill}
              d="M12 2 C17 4, 21 9, 19 15 C17 20, 11 22, 7 18 C3 14, 5 6, 12 2 Z"
            />
          </svg>
        ))}
      </div>

      {/* Delicate twinkling fairy stars */}
      {STARS.map((st, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: st.x,
            top: st.y,
            width: st.s,
            height: st.s,
            opacity: st.opacity,
            animationDelay: st.delay,
          }}
          className={`absolute animate-star-twinkle ${st.color}`}
        >
          <path
            fill="currentColor"
            d="M12 1 C13.2 7.5 16.5 10.8 23 12 C16.5 13.2 13.2 16.5 12 23 C10.8 16.5 7.5 13.2 1 12 C7.5 10.8 10.8 7.5 12 1 Z"
          />
        </svg>
      ))}
    </div>
  );
};
