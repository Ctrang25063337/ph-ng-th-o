import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProfileData } from '../types';
import { RichText } from './RichText';

interface HomePageProps {
  profile: ProfileData;
  onOpenProjects: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ profile, onOpenProjects }) => {
  return (
    <div className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[960px] animate-fade-up">
      {/* Header row with floating rose pearl badge */}
      <header className="relative flex items-start justify-between gap-6 pb-6 border-b border-[#F2CCE0] dark:border-[#4F2D55]">
        <div>
          <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#D9588F] dark:text-[#F6B2CF]">
            Trang giới thiệu
          </p>
          <h1 className="mt-2 font-display italic font-bold text-[clamp(2.6rem,5vw,3.8rem)] leading-[1.06] text-[#8E2E5C] dark:text-[#FFE0EE]">
            Lời mở đầu
          </h1>
        </div>

        <div
          aria-hidden="true"
          className="hidden sm:flex floating-orb-badge animate-orb-float w-[92px] h-[92px] rounded-full shrink-0
            items-center justify-center text-center p-3 select-none"
        >
          <span className="text-[13px] font-semibold leading-tight text-white">
            Lời
            <br />
            mở đầu
          </span>
        </div>
      </header>

      {/* Fairytale Cherry Blossom Storybook Banner (user's IMG_4234) */}
      <figure className="mt-7 rounded-[20px] overflow-hidden border border-[#F0C2D7] dark:border-[#59335E] shadow-[0_14px_34px_-22px_rgba(168,52,106,0.45)] aspect-[21/8] bg-[#FCE2EE] dark:bg-[#2F1A36]">
        <img
          src="/assets/aistudio/IMG_4234_856a3f4b.JPG"
          alt="Cây hoa anh đào hồng nở rộ trên đồng cỏ cổ tích"
          className="w-full h-full object-cover object-[50%_46%] dark:brightness-90 transition-all duration-700"
        />
      </figure>

      {/* Welcome Lead */}
      <p className="mt-7 text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#4B2A3B] dark:text-[#F8E7F0] max-w-[68ch]">
        <RichText text={profile.welcomeLead} />
      </p>

      {/* Giới thiệu bản thân */}
      <section className="mt-8 rounded-[18px] border border-[#F0C5DA] dark:border-[#54325C] bg-white/86 dark:bg-[#321D3E]/84 px-6 sm:px-8 py-7 shadow-[0_12px_30px_-24px_rgba(168,52,106,0.28)]">
        <h2 className="font-display italic text-[28px] sm:text-[30px] font-semibold leading-snug text-[#8E2E5C] dark:text-[#FFE0EE]">
          Giới thiệu bản thân
        </h2>
        <p className="mt-3 text-[15px] leading-[1.88] text-[#542E42] dark:text-[#F2DCE8]">
          {profile.aboutParagraph}
        </p>
      </section>

      {/* Two-column split cards */}
      <div className="mt-7 grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-6 items-stretch">
        <section className="rounded-[18px] border border-[#F0C5DA] dark:border-[#54325C] bg-white/86 dark:bg-[#321D3E]/84 px-6 sm:px-7 py-7 flex flex-col shadow-[0_12px_30px_-24px_rgba(168,52,106,0.28)]">
          <h2 className="font-display italic text-[26px] font-semibold leading-snug text-[#8E2E5C] dark:text-[#FFE0EE]">
            Mục tiêu học tập và định hướng
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.75] text-[#542E42] dark:text-[#F2DCE8]">
            {profile.learningGoalsIntro}
          </p>
          <ul className="mt-3 divide-y divide-dashed divide-[#EFC3D8] dark:divide-[#59345F] text-[14.5px] leading-[1.78] text-[#542E42] dark:text-[#F2DCE8]">
            {profile.learningGoals.map((goal, idx) => (
              <li key={idx} className="py-2.5 flex items-start gap-2.5">
                <span className="text-[#D9588F] dark:text-[#F6B2CF] font-semibold shrink-0">–</span>
                <span>{goal}</span>
              </li>
            ))}
            <li className="pt-3 pb-1 flex items-start gap-2.5">
              <span className="text-[#D69A3B] dark:text-[#F2C46D] font-semibold shrink-0">–</span>
              <span>
                <strong className="font-semibold text-[#7A254F] dark:text-white">
                  Định hướng lâu dài:
                </strong>{' '}
                {profile.longTermDirection}
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-[18px] border border-[#F0C5DA] dark:border-[#54325C] bg-white/86 dark:bg-[#321D3E]/84 px-6 sm:px-7 py-7 flex flex-col justify-between shadow-[0_12px_30px_-24px_rgba(168,52,106,0.28)]">
          <div>
            <h2 className="font-display italic text-[26px] font-semibold leading-snug text-[#8E2E5C] dark:text-[#FFE0EE]">
              Mục tiêu của portfolio
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.88] text-[#542E42] dark:text-[#F2DCE8] whitespace-pre-line">
              {profile.portfolioPurposeParagraph}
            </p>
          </div>

          <div className="mt-7 pt-4 border-t border-dashed border-[#EFC3D8] dark:border-[#59345F]">
            <button
              type="button"
              onClick={onOpenProjects}
              className="iris-link gap-2 text-sm font-semibold text-[#B33D73] dark:text-[#FFD1E6] cursor-pointer"
            >
              <span>Xem tổng quan kỹ năng &amp; 6 bài tập</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
