import React, { useMemo } from 'react';
import { ArrowRight, CloudSun, MoonStar, Sun } from 'lucide-react';
import { ProfileData } from '../types';
import { TwinkleStar } from './EditorialArt';
import { VnuLogos } from './VnuLogos';

interface CoverPageProps {
  profile: ProfileData;
  isFlipping: boolean;
  onOpen: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({
  profile,
  isFlipping,
  onOpen,
}) => {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return {
        text: 'Chào mừng bạn ghé thăm.',
        Icon: Sun,
        iconClass: 'text-[#DF9F3E]',
      };
    }
    if (hour >= 12 && hour < 18) {
      return {
        text: 'Chào mừng bạn ghé thăm.',
        Icon: CloudSun,
        iconClass: 'text-[#DF9F3E]',
      };
    }
    return {
      text: 'Chào mừng bạn ghé thăm.',
      Icon: MoonStar,
      iconClass: 'text-[#D9699A] dark:text-[#F6C86E]',
    };
  }, []);

  const GreetingIcon = greeting.Icon;

  return (
    <main className="min-h-[calc(100vh-4rem)] print:min-h-0 flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12 print:py-4">
      <section
        aria-label="Trang bìa Digital Portfolio"
        className={`relative w-full max-w-[1080px] rounded-[28px] overflow-hidden
          border border-white/90 dark:border-[#6E4074]/80
          bg-[#FFF8FB]/92 dark:bg-[#22122B]/92 backdrop-blur-xl
          shadow-[0_32px_76px_-26px_rgba(168,52,106,0.36)]
          dark:shadow-[0_32px_82px_-24px_rgba(6,2,12,0.78)]
          grid grid-cols-1 md:grid-cols-[0.82fr_1fr] print:grid-cols-[0.82fr_1fr]
          transition-all ${isFlipping ? 'animate-cover-flip' : 'animate-folio-open'}`}
      >
        {/* Top fairytale pastel accent bar */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 left-0 right-0 h-[5px] z-10
            bg-gradient-to-r from-[#F9B4D0] via-[#E580B2] via-60% to-[#C88CE8]"
        />

        {/* LEFT PANEL: Cover portrait photo */}
        <div className="relative p-5 sm:p-7 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-[#F0C2D7]/85 dark:border-[#59345F]/85 bg-white/45 dark:bg-[#190D22]/55">
          <div className="relative flex-1 min-h-[340px] sm:min-h-[410px] md:min-h-[470px] w-full rounded-[16px] overflow-hidden border border-[#F0C2D7] dark:border-[#6A3E73] bg-[#EDEDED] shadow-[0_14px_30px_-16px_rgba(150,42,96,0.28)]">
            <img
              src="/assets/aistudio/A_nh_ma_n_hi_nh_2026-12-29_lu_c_22.11.13_276f2343.png"
              alt={`Ảnh bìa ${profile.name}`}
              className="w-full h-full object-cover object-[50%_72%] scale-[1.04]"
            />
          </div>

          {/* Minimal caption row beneath the framed cover plate */}
          <div className="flex items-center justify-between gap-3 px-0.5 text-[12px] sm:text-[12.5px] font-medium text-[#8C4D6D] dark:text-[#DFBDD0]">
            <span className="inline-flex items-center gap-2 min-w-0">
              <TwinkleStar className="w-3.5 h-3.5 text-[#E36B9E] dark:text-[#F6C86E] shrink-0" />
              <span className="truncate">Digital Portfolio</span>
            </span>
            <span className="tabular-nums shrink-0 text-[#A56284] dark:text-[#CFA6BC]">
              {profile.courseCode} · 2026
            </span>
          </div>
        </div>

        {/* RIGHT PANEL: Title, Logos, Student Info & CTA */}
        <div className="relative px-6 sm:px-10 md:px-11 py-8 sm:py-11 flex flex-col justify-center text-center">
          {/* Decorative corner sparkle stars */}
          <TwinkleStar
            aria-hidden="true"
            className="hidden sm:block absolute top-6 left-6 w-4 h-4 text-[#F2A4C7] dark:text-[#F6C86E]/80 opacity-80"
          />
          <TwinkleStar
            aria-hidden="true"
            className="hidden sm:block absolute top-6 right-6 w-4.5 h-4.5 text-[#DF9F3E] dark:text-[#F289B5]/85 opacity-80"
          />

          {/* Top fairy star hairline divider */}
          <div className="flex items-center justify-center gap-2.5 mb-4" aria-hidden="true">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#E79EC0]" />
            <TwinkleStar className="w-3 h-3 text-[#DF9F3E] dark:text-[#F6C86E]" />
            <TwinkleStar className="w-3.5 h-3.5 text-[#E36B9E] dark:text-[#F9A8CB]" />
            <TwinkleStar className="w-3 h-3 text-[#C88CE8] dark:text-[#DFB6F5]" />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#E79EC0]" />
          </div>

          {/* Dynamic greeting */}
          <p className="inline-flex items-center justify-center gap-1.5 font-display italic text-[16px] font-medium text-[#B34276] dark:text-[#F9C6DC]">
            <GreetingIcon className={`w-4 h-4 shrink-0 ${greeting.iconClass}`} />
            <span>{greeting.text}</span>
          </p>

          {/* Institution name */}
          <div className="mt-3 space-y-0.5 text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.11em] uppercase text-[#8A3B62] dark:text-[#E6BDD1]">
            <p>Đại học Quốc gia Hà Nội</p>
            <p className="text-[#2D7F58] dark:text-[#7FD9A8]">Viện Đào tạo số và Khảo thí</p>
          </div>

          {/* VNU + VNU-IDT logos */}
          <div className="mt-4 flex justify-center">
            <VnuLogos />
          </div>

          {/* Display italic title */}
          <h1
            className="mt-6 font-display italic font-semibold tracking-[-0.015em]
              text-[clamp(2.8rem,5.2vw,4.15rem)] leading-[1.04] cover-title-gradient select-none"
          >
            Digital Portfolio
          </h1>

          {/* Course subtitle */}
          <p className="mt-2 font-display italic text-[clamp(1.15rem,2vw,1.45rem)] font-medium text-[#C0447B] dark:text-[#F7B9D4]">
            {profile.courseName}
          </p>

          {/* Student details box */}
          <div
            className="mt-6 rounded-[14px] border border-[#ECC0D5] dark:border-[#623A69]
              bg-white/75 dark:bg-[#311A3C]/78 px-5 py-4 text-left space-y-1.5
              text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#542B40] dark:text-[#F5DFEA]"
          >
            <p>
              <strong className="font-semibold text-[#7A254F] dark:text-[#FFE0EE]">
                Sinh viên:
              </strong>{' '}
              {profile.name}
              <span className="mx-2 text-[#DC8CB2]">·</span>
              <strong className="font-semibold text-[#7A254F] dark:text-[#FFE0EE]">
                MSV
              </strong>{' '}
              <span className="tabular-nums">{profile.studentId}</span>
            </p>
            <p>
              <strong className="font-semibold text-[#7A254F] dark:text-[#FFE0EE]">
                Đơn vị đào tạo:
              </strong>{' '}
              {profile.universityShort}
            </p>
            <p>
              <strong className="font-semibold text-[#7A254F] dark:text-[#FFE0EE]">
                Học phần:
              </strong>{' '}
              <span className="tabular-nums">{profile.courseCode}</span>
              <span className="mx-2 text-[#DC8CB2]">·</span>
              <strong className="font-semibold text-[#7A254F] dark:text-[#FFE0EE]">
                Mã lớp
              </strong>{' '}
              <span className="tabular-nums">{profile.classCode}</span>
            </p>
          </div>

          {/* Primary CTA button */}
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpen}
              className="cover-cta-btn soft-press w-full h-[52px] rounded-[13px]
                inline-flex items-center justify-center gap-2.5
                text-[15px] font-semibold tracking-wide text-white cursor-pointer"
            >
              <span>Lật mở Portfolio</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
