import React from 'react';
import { ProfileData } from '../types';
import { BmoIcon } from './AmbientMotion';
import { VnuLogos } from './VnuLogos';

interface HeaderProps {
  profile: ProfileData;
  onGoCover: () => void;
}

export const Header: React.FC<HeaderProps> = ({ profile, onGoCover }) => {
  return (
    <header
      className="sticky top-0 z-40 w-full no-print border-b border-[#CBD6CD] dark:border-[#2A434C]
        bg-[#FAF8F2]/88 dark:bg-[#0E1A22]/86 backdrop-blur-md transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoCover}
            title="Quay về trang bìa"
            className="inline-flex items-center gap-2 font-display italic text-xl sm:text-[22px] font-semibold text-[#20302B] dark:text-[#F2EFE6]
              hover:text-[#C6433A] dark:hover:text-[#EAB349] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BmoIcon className="w-4.5 h-5 text-[#2D7D6D] dark:text-[#5BB8A2] shrink-0" />
            <span>Digital Portfolio</span>
          </button>
        </div>

        <div className="hidden md:flex items-center justify-center shrink-0">
          <VnuLogos compact />
        </div>

        <button
          type="button"
          onClick={onGoCover}
          title="Quay về trang bìa"
          className="text-right shrink-0 cursor-pointer group"
        >
          <span className="block font-display italic text-base sm:text-[18px] font-semibold leading-tight text-[#20302B] dark:text-[#F2EFE6] group-hover:text-[#C6433A] dark:group-hover:text-[#EAB349] transition-colors whitespace-nowrap">
            {profile.name}
          </span>
          <span className="block text-[11px] sm:text-xs tabular-nums tracking-wide text-[#4E645D] dark:text-[#9FB5AE] whitespace-nowrap">
            MSSV {profile.studentId}
          </span>
        </button>
      </div>
    </header>
  );
};
