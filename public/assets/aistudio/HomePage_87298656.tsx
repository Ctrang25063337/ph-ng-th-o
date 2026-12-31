import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProfileData } from '../types';
import { ScrollReveal } from './AmbientMotion';
import { RichText } from './RichText';
import { StickerBadge, TwinkleStar } from './StickerBadge';

interface HomePageProps {
  profile: ProfileData;
  onOpenProjects: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ profile, onOpenProjects }) => {
  return (
    <div className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[920px] animate-ink-in">
      {/* Header row with crimson pennant seal badge */}
      <div className="relative flex items-start justify-between gap-6 pb-6 border-b border-[#CBD6CD] dark:border-[#2A434C]">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#2D7D6D] dark:text-[#5BB8A2]">
            Trang giới thiệu
          </p>
          <h1 className="mt-1.5 font-display italic font-semibold text-[clamp(2.4rem,4.5vw,3.4rem)] leading-[1.08] text-[#20302B] dark:text-[#F2EFE6]">
            Lời mở đầu
          </h1>
        </div>

        {/* Colorful BMO sticker & twinkling stars */}
        <div aria-hidden="true" className="hidden sm:flex shrink-0 items-center gap-2 select-none">
          <TwinkleStar color="#F38FB2" className="w-4 h-4" />
          <StickerBadge name="bmo_mint" className="w-[74px] h-[74px]" tilt={6} />
          <TwinkleStar color="#F7C948" className="w-5 h-5 -mt-8" />
        </div>
      </div>

      {/* Tasteful panoramic Tree House window ribbon */}
      <figure className="mt-7 rounded-[8px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] aspect-[21/6] bg-[#BFE4DC] dark:bg-[#0E1A22]">
        <img
          src="/assets/aistudio/treehouse_landscape.jpg"
          alt="Toàn cảnh Nhà Cây Adventure Time"
          className="w-full h-full object-cover object-[50%_56%] dark:brightness-75 dark:saturate-85 transition-all duration-700"
        />
      </figure>

      {/* Opening Welcome Lead */}
      <p className="mt-7 text-[15.5px] md:text-[16.5px] leading-[1.85] text-[#20302B] dark:text-[#F2EFE6]/92 max-w-[66ch]">
        <RichText text={profile.welcomeLead} />
      </p>

      {/* Giới thiệu bản thân */}
      <ScrollReveal>
        <section className="mt-8 relative rounded-[12px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE]/82 dark:bg-[#1B2E36]/72">
          <div className="h-1 w-full sticker-rainbow-bar" aria-hidden="true" />
          <div className="px-6 sm:px-8 py-7 relative">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display italic text-2xl sm:text-[26px] font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                Giới thiệu bản thân
              </h2>
              <StickerBadge name="pb" className="w-12 h-12 shrink-0" tilt={-6} />
            </div>
            <p className="mt-3 text-[15px] leading-[1.85] text-[#20302B]/90 dark:text-[#F2EFE6]/88">
              {profile.aboutParagraph}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Bottom 2-column split: Mục tiêu học tập & định hướng | Mục tiêu của portfolio */}
      <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <ScrollReveal delay={60} className="h-full">
          <section className="h-full rounded-[8px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE]/78 dark:bg-[#1B2E36]/68 px-6 py-7 flex flex-col">
            <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
              Mục tiêu học tập và định hướng
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.72] text-[#20302B]/90 dark:text-[#F2EFE6]/88">
              {profile.learningGoalsIntro}
            </p>
            <ul className="mt-3 divide-y divide-dashed divide-[#CBD6CD] dark:divide-[#2A434C] text-[14.5px] leading-[1.75] text-[#20302B]/90 dark:text-[#F2EFE6]/86">
              {profile.learningGoals.map((goal, idx) => (
                <li key={idx} className="py-2.5 flex items-start gap-2">
                  <span className="text-[#C6433A] dark:text-[#EAB349] font-medium shrink-0">–</span>
                  <span>{goal}</span>
                </li>
              ))}
              <li className="pt-3 pb-1 flex items-start gap-2">
                <span className="text-[#2D7D6D] dark:text-[#5BB8A2] font-medium shrink-0">–</span>
                <span>
                  <strong className="font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                    Định hướng lâu dài:
                  </strong>{' '}
                  {profile.longTermDirection}
                </span>
              </li>
            </ul>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={120} className="h-full">
          <section className="h-full rounded-[10px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#FDF5F7]/75 dark:bg-[#1B2E36]/68 px-6 py-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                  Mục tiêu của portfolio
                </h2>
                <StickerBadge name="lady_crayon" className="w-12 h-12 shrink-0" tilt={6} />
              </div>
              <p className="mt-3.5 text-[14.5px] leading-[1.85] text-[#20302B]/90 dark:text-[#F2EFE6]/86">
                {profile.portfolioPurposeParagraph}
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-dashed border-[#CBD6CD] dark:border-[#2A434C] flex items-center justify-between gap-3 no-print">
              <button
                type="button"
                onClick={onOpenProjects}
                className="brush-link inline-flex items-center gap-2 text-sm font-medium text-[#C6433A] dark:text-[#EAB349] cursor-pointer"
              >
                <span>Bắt đầu khám phá 6 bài thực hành</span>
                <ArrowRight className="w-4 h-4 inline ml-1 -mt-0.5" />
              </button>
              <StickerBadge name="jake_crayon" className="w-10 h-10 shrink-0" tilt={-5} />
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
};
