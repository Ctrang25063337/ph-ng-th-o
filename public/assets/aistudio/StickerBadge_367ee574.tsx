import React from 'react';

export type StickerName =
  | 'finn_crayon'
  | 'jake_crayon'
  | 'bmo_crayon'
  | 'lady_crayon'
  | 'bmo_mint'
  | 'gunter'
  | 'pb'
  | 'lsp_pastel'
  | 'finn_pastel';

export const STICKER_SRC: Record<StickerName, string> = {
  finn_crayon: '/assets/stickers/finn_crayon.png',
  jake_crayon: '/assets/stickers/jake_crayon.png',
  bmo_crayon: '/assets/stickers/bmo_crayon.png',
  lady_crayon: '/assets/stickers/lady_crayon.png',
  bmo_mint: '/assets/stickers/bmo_mint.png',
  gunter: '/assets/stickers/gunter.png',
  pb: '/assets/stickers/pb.png',
  lsp_pastel: '/assets/stickers/lsp_pastel.png',
  finn_pastel: '/assets/stickers/finn_pastel.png',
};

interface StickerBadgeProps {
  name: StickerName;
  alt?: string;
  className?: string;
  tilt?: number;
  bob?: boolean;
}

/** Decorative Adventure Time vinyl sticker cropped from the user's uploaded sheets */
export const StickerBadge: React.FC<StickerBadgeProps> = ({
  name,
  alt = '',
  className = 'w-14 h-14',
  tilt = -4,
  bob = true,
}) => {
  return (
    <img
      src={STICKER_SRC[name]}
      alt={alt}
      aria-hidden={alt === ''}
      draggable={false}
      style={{ transform: `rotate(${tilt}deg)` }}
      className={`select-none object-contain transition-transform duration-300
        drop-shadow-[0_6px_12px_rgba(32,48,43,0.22)] dark:drop-shadow-[0_6px_14px_rgba(0,0,0,0.48)]
        hover:scale-110 hover:rotate-3
        ${bob ? 'animate-sticker-float' : ''} ${className}`}
    />
  );
};

/** Small colorful 4-point twinkling star accent matching the pastel sticker sheets */
export const TwinkleStar: React.FC<{
  color?: string;
  className?: string;
}> = ({ color = '#F7C948', className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`animate-star-twinkle shrink-0 pointer-events-none ${className}`}
  >
    <path
      d="M12 1 C13.2 7.5 16.5 10.8 23 12 C16.5 13.2 13.2 16.5 12 23 C10.8 16.5 7.5 13.2 1 12 C7.5 10.8 10.8 7.5 12 1 Z"
      fill={color}
    />
    <circle cx="12" cy="12" r="2" fill="#FFFDF5" />
  </svg>
);
