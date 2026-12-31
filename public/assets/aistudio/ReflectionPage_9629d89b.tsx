import React, { useEffect, useState } from 'react';
import { ProfileData, ReflectionData } from '../types';
import { ScrollReveal, SealStamp } from './AmbientMotion';
import { StickerBadge, TwinkleStar } from './StickerBadge';

interface ReflectionPageProps {
  profile: ProfileData;
  reflection: ReflectionData;
  onSaveReflection: (updated: ReflectionData) => void;
}

export const ReflectionPage: React.FC<ReflectionPageProps> = ({
  profile,
  reflection,
  onSaveReflection,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ReflectionData>(reflection);

  useEffect(() => {
    setDraft(reflection);
  }, [reflection]);

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-[#FAF8F2] dark:bg-[#14232B] text-[#20302B] dark:text-[#F2EFE6] ' +
    'border border-[#CBD6CD] dark:border-[#2A434C] rounded-[4px] ' +
    'focus:outline-none focus:border-[#C6433A] dark:focus:border-[#EAB349]';

  const handleSave = () => {
    onSaveReflection(draft);
    setIsEditing(false);
  };

  const viewData = isEditing ? draft : reflection;

  return (
    <div className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[920px]">
      <header className="flex flex-wrap items-end justify-between gap-5 pb-7 border-b border-[#CBD6CD] dark:border-[#2A434C]">
        <div className="animate-ink-in">
          <p className="text-xs font-semibold tracking-wide text-[#2D7D6D] dark:text-[#5BB8A2]">
            Phản tư cá nhân · Nhìn lại 6 chặng hành trình
          </p>
          <h1 className="mt-1.5 font-display italic font-semibold text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.08] text-[#20302B] dark:text-[#F2EFE6]">
            Tổng kết & nhìn lại
          </h1>
        </div>

        <div className="flex items-center gap-3 no-print">
          <TwinkleStar color="#F38FB2" className="w-4 h-4 hidden sm:block" />
          <StickerBadge name="lsp_pastel" className="w-11 h-11 hidden sm:block" tilt={-6} />
        </div>
      </header>

      {/* Experience */}
      <section className="py-9 space-y-4">
        <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
          Trải nghiệm và cảm nhận cá nhân
        </h2>
        {isEditing ? (
          <textarea
            rows={6}
            value={draft.experienceParagraphs.join('\n\n')}
            onChange={(e) =>
              setDraft({
                ...draft,
                experienceParagraphs: e.target.value.split(/\n{2,}/).filter((p) => p.trim()),
              })
            }
            className={inputClass}
          />
        ) : (
          viewData.experienceParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-[15px] leading-[1.85] text-[#20302B]/90 dark:text-[#F2EFE6]/88 max-w-[68ch]"
            >
              {para}
            </p>
          ))
        )}
      </section>

      {/* Highlight */}
      <ScrollReveal variant="unroll">
        <section className="rounded-[10px] overflow-hidden bg-[#FDF5F7]/80 dark:bg-[#14232B]/70 border border-[#CBD6CD] dark:border-[#2A434C] mb-10">
          <div className="h-1 w-full sticker-rainbow-bar" aria-hidden="true" />
          <div className="px-6 sm:px-8 py-8">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#C6433A] dark:text-[#E05C4F]">
              Điểm tâm đắc nhất
            </p>
            <StickerBadge name="finn_crayon" className="w-10 h-10 shrink-0" tilt={6} />
          </div>
          {isEditing ? (
            <div className="mt-2.5 space-y-2.5">
              <input
                type="text"
                value={draft.favoriteHighlightTitle}
                onChange={(e) =>
                  setDraft({ ...draft, favoriteHighlightTitle: e.target.value })
                }
                className={`${inputClass} font-display italic text-xl`}
              />
              <textarea
                rows={3}
                value={draft.favoriteHighlightBody}
                onChange={(e) =>
                  setDraft({ ...draft, favoriteHighlightBody: e.target.value })
                }
                className={inputClass}
              />
            </div>
          ) : (
            <>
              <h2 className="mt-1.5 font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                {viewData.favoriteHighlightTitle}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.82] text-[#20302B]/88 dark:text-[#F2EFE6]/86">
                {viewData.favoriteHighlightBody}
              </p>
            </>
          )}
          </div>
        </section>
      </ScrollReveal>

      {/* Key Skills */}
      <ScrollReveal>
        <section className="pb-10 border-b border-[#CBD6CD] dark:border-[#2A434C]">
          <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6] mb-6">
            Kiến thức và kỹ năng quan trọng nhất đã học được
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {viewData.keySkills.map((item) => (
              <div
                key={item.id}
                className="rounded-[4px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE]/55 dark:bg-[#14232B]/50 p-5 space-y-1.5"
              >
                <span className="text-xs tabular-nums font-medium text-[#2D7D6D] dark:text-[#5BB8A2]">
                  Từ bài {item.weekCode}
                </span>
                <h3 className="font-display italic text-xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                  {item.skill}
                </h3>
                <p className="text-sm leading-[1.7] text-[#4E645D] dark:text-[#9FB5AE]">
                  {item.insight}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Challenges */}
      <ScrollReveal>
        <section className="py-10 border-b border-[#CBD6CD] dark:border-[#2A434C]">
          <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6] mb-5">
            Những thách thức gặp phải và cách vượt qua
          </h2>
          <div className="divide-y divide-dashed divide-[#CBD6CD] dark:divide-[#2A434C]">
            {viewData.challenges.map((row, idx) => (
              <div key={row.id} className="py-4 first:pt-0 last:pb-0 space-y-1">
                <p className="text-xs font-medium text-[#C98F24] dark:text-[#EAB349]">
                  Thách thức 0{idx + 1}
                </p>
                <h3 className="font-display italic text-xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                  {row.challenge}
                </h3>
                <p className="text-sm leading-[1.75] text-[#4E645D] dark:text-[#9FB5AE]">
                  <strong className="text-[#20302B] dark:text-[#F2EFE6]">Cách giải quyết:</strong>{' '}
                  {row.solution}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Closing Signature ("Lạc khoản") */}
      <section className="pt-9 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2 max-w-[56ch]">
          <h2 className="font-display italic text-xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
            Hướng phát triển tiếp theo
          </h2>
          {isEditing ? (
            <textarea
              rows={3}
              value={draft.futureDirection}
              onChange={(e) => setDraft({ ...draft, futureDirection: e.target.value })}
              className={inputClass}
            />
          ) : (
            <p className="text-sm leading-[1.8] text-[#4E645D] dark:text-[#9FB5AE]">
              {viewData.futureDirection}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3.5 shrink-0">
          <SealStamp char={profile.sealChar || 'TT'} size="md" title={profile.name} />
          <div>
            <p className="font-display italic text-lg font-semibold text-[#20302B] dark:text-[#F2EFE6] leading-tight">
              {profile.name}
            </p>
            <p className="text-xs tabular-nums text-[#4E645D] dark:text-[#9FB5AE]">
              MSSV {profile.studentId}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
