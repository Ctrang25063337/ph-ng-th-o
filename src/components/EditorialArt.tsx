import React from 'react';
import { ProjectArtKey } from '../types';

/** Delicate 4-point twinkling fairy star icon */
export const TwinkleStar: React.FC<{
  className?: string;
}> = ({ className = 'w-3.5 h-3.5 text-[#E06C9F] dark:text-[#F4B6D2]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`animate-star-twinkle shrink-0 pointer-events-none ${className}`}
  >
    <path
      d="M12 1 C13.2 7.5 16.5 10.8 23 12 C16.5 13.2 13.2 16.5 12 23 C10.8 16.5 7.5 13.2 1 12 C7.5 10.8 10.8 7.5 12 1 Z"
      fill="currentColor"
    />
  </svg>
);

/** Default student portrait displayed in the sidebar profile card */
export const PortraitPlaceholder: React.FC<{ initials?: string; name: string }> = ({
  name,
}) => (
  <div className="relative w-full h-full overflow-hidden bg-[#ECEEF1]">
    <img
      src="/assets/aistudio/A_nh_d23f738c.jpeg"
      alt={`Chân dung ${name}`}
      className="w-full h-full object-cover object-[50%_72%]"
    />
  </div>
);

export const PROJECT_ART_MAP: Record<
  ProjectArtKey,
  { src: string; alt: string; className?: string }
> = {
  files: {
    src: '/assets/aistudio/IMG_7166_0c8c30c3.JPG',
    alt: 'Minh hoạ Bài 1: Thao tác cơ bản với tệp tin và thư mục',
  },
  search: {
    src: '/assets/aistudio/IMG_7167_084c3231.JPG',
    alt: 'Minh hoạ Bài 2: Tìm kiếm và đánh giá thông tin học thuật (TRUE / FAKE)',
    className: 'scale-[1.22] group-hover:scale-[1.28]',
  },
  prompt: {
    src: '/assets/aistudio/B_i_3_b4bf3481.jpg',
    alt: 'Minh hoạ Bài 3: Viết Prompt hiệu quả cho các tác vụ học tập',
  },
  collab: {
    src: '/assets/aistudio/IMG_7169_9746e254.JPG',
    alt: 'Minh hoạ Bài 4: Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
  },
  media: {
    src: '/assets/aistudio/IMG_7170_f8662740.JPG',
    alt: 'Minh hoạ Bài 5: Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
  },
  ethics: {
    src: '/assets/aistudio/IMG_7171_bce5940c.JPG',
    alt: 'Minh hoạ Bài 6: Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
  },
};

/**
 * Displays the user's attached illustration for each exercise
 * with a gentle rose scrim badge for the chapter number.
 */
export const ProjectArtPlate: React.FC<{
  artKey: ProjectArtKey;
  code: string;
}> = ({ artKey, code }) => {
  const art = PROJECT_ART_MAP[artKey];

  return (
    <div className="relative w-full h-full overflow-hidden bg-white dark:bg-[#2F1A36]">
      <img
        src={art.src}
        alt={art.alt}
        className={`w-full h-full object-cover object-center transition-transform duration-700 ${
          art.className || 'group-hover:scale-[1.06]'
        }`}
      />
      {/* Gentle bottom-top scrim so badge and edge blend gracefully */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#5C1F3E]/20 via-transparent to-[#FFF1F7]/10 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center
          font-display italic text-[17px] font-bold text-[#8E2E5C]
          bg-white/92 backdrop-blur-xs border border-[#F3C5DA] shadow-xs"
      >
        {code}
      </span>
    </div>
  );
};
