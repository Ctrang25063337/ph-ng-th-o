import React from 'react';
import { Menu } from 'lucide-react';
import { ProfileData } from '../types';
import { TwinkleStar } from './EditorialArt';
import { VnuLogos } from './VnuLogos';

interface HeaderProps {
  profile: ProfileData;
  showMenuButton?: boolean;
  onToggleMobileMenu?: () => void;
  onGoCover: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  showMenuButton = false,
  onToggleMobileMenu,
  onGoCover,
}) => {
  return (
    <header
      className="sticky top-0 z-40 w-full no-print border-b border-[#F2C6DA]/85 dark:border-[#4B2B52]
        bg-[#FFF4F9]/88 dark:bg-[#211229]/86 backdrop-blur-md transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          {showMenuButton && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Mở mục lục"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg
                text-[#8E2E5C] dark:text-[#FFD4E7] hover:bg-[#FFE3F0] dark:hover:bg-white/10
                transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={onGoCover}
            title="Quay về trang bìa"
            className="inline-flex items-center gap-2 font-display italic text-[22px] sm:text-[24px] font-semibold
              text-[#8E2E5C] dark:text-[#FFD8E9] hover:text-[#D9588F] dark:hover:text-[#F6C86E]
              transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <TwinkleStar className="w-3.5 h-3.5 text-[#E58EB4] dark:text-[#F6C86E]" />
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
          <span className="block font-display italic text-base sm:text-[18px] font-semibold leading-tight text-[#8E2E5C] dark:text-[#FFEDF5] group-hover:text-[#D9588F] dark:group-hover:text-[#F6C86E] transition-colors whitespace-nowrap">
            {profile.name}
          </span>
          <span className="block text-[11px] sm:text-xs tabular-nums tracking-wide text-[#84576D] dark:text-[#CFA6BC] whitespace-nowrap">
            MSV {profile.studentId}
          </span>
        </button>
      </div>
    </header>
  );
};
