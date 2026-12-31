import React, { useEffect, useState } from 'react';
import { Pencil, Save } from 'lucide-react';
import { ProfileData, ReflectionData } from '../types';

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
    'w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1E1027] text-[#4B2A3B] dark:text-[#FAEBF2] ' +
    'border border-[#EBC0D5] dark:border-[#5C3662] rounded-[10px] ' +
    'focus:outline-none focus:border-[#D9588F] dark:focus:border-[#F289B5]';

  const handleSave = () => {
    onSaveReflection(draft);
    setIsEditing(false);
  };

  const viewData = isEditing ? draft : reflection;

  return (
    <div className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[940px] space-y-9 animate-fade-up">
      <header className="flex flex-wrap items-start justify-between gap-5 pb-6 border-b border-[#F0C2D7] dark:border-[#54325C]">
        <div>
          <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#D9588F] dark:text-[#F6B2CF]">
            Tổng kết &amp; phản tư cá nhân
          </p>
          <h1 className="mt-2 font-display italic font-bold text-[clamp(2.4rem,4.6vw,3.5rem)] leading-[1.06] text-[#8E2E5C] dark:text-[#FFE0EE]">
            Lời kết
          </h1>
        </div>

        <div className="flex items-center gap-3 no-print">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setDraft(reflection);
                  setIsEditing(false);
                }}
                className="px-3.5 py-2 text-xs font-medium rounded-[10px] border border-[#EBC0D5] dark:border-[#5C3662] text-[#7E5369] dark:text-[#DFBDD0] cursor-pointer"
              >
                Huỷ
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="soft-press inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-[10px] bg-[#D9588F] hover:bg-[#C1437A] text-white cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu lời kết</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="soft-press inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-[10px] border border-[#EBC0D5] dark:border-[#5C3662] bg-white/82 dark:bg-[#321D3E] text-[#8E2E5C] dark:text-[#FFE0EE] hover:border-[#D9588F] cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Chỉnh sửa</span>
            </button>
          )}
        </div>
      </header>

      {/* Experience */}
      <section className="space-y-4">
        <h2 className="font-display italic text-[28px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE]">
          Trải nghiệm và cảm nhận cá nhân
        </h2>
        {isEditing ? (
          <textarea
            rows={6}
            value={draft.experienceParagraphs.join('\n\n')}
            onChange={(e) =>
              setDraft({
                ...draft,
                experienceParagraphs: e.target.value
                  .split(/\n{2,}/)
                  .filter((p) => p.trim()),
              })
            }
            className={inputClass}
          />
        ) : (
          viewData.experienceParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-[15.5px] leading-[1.85] text-[#4B2A3B] dark:text-[#F5E0EC] max-w-[70ch]"
            >
              {para}
            </p>
          ))
        )}
      </section>

      {/* Highlight card */}
      <section className="rounded-[18px] border border-[#F0C5DA] dark:border-[#59345F] bg-[#FFF1F7]/88 dark:bg-[#321D3E]/84 px-6 sm:px-8 py-7">
        <p className="text-xs font-semibold tracking-[0.06em] text-[#D9588F] dark:text-[#F6B2CF]">
          Điểm tâm đắc nhất
        </p>
        {isEditing ? (
          <div className="mt-2.5 space-y-2.5">
            <input
              type="text"
              value={draft.favoriteHighlightTitle}
              onChange={(e) =>
                setDraft({ ...draft, favoriteHighlightTitle: e.target.value })
              }
              className={`${inputClass} font-display italic text-xl font-semibold`}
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
            <h2 className="mt-1.5 font-display italic text-[26px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE]">
              {viewData.favoriteHighlightTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.85] text-[#4B2A3B] dark:text-[#F5E0EC]">
              {viewData.favoriteHighlightBody}
            </p>
          </>
        )}
      </section>

      {/* Key skills grid */}
      <section>
        <h2 className="font-display italic text-[28px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE] mb-5">
          Kỹ năng quan trọng nhất đã học được
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-4">
          {viewData.keySkills.map((item) => (
            <div
              key={item.id}
              className="rounded-[16px] border border-[#F0C5DA] dark:border-[#59345F] bg-white/85 dark:bg-[#321D3E]/84 p-5 space-y-1.5"
            >
              <span className="text-xs tabular-nums font-semibold text-[#C8437E] dark:text-[#FFB3D3]">
                Từ bài {item.weekCode}
              </span>
              <h3 className="font-display italic text-[22px] font-semibold text-[#7A254F] dark:text-[#FFE8F2]">
                {item.skill}
              </h3>
              <p className="text-[13.5px] leading-[1.72] text-[#6B4055] dark:text-[#DFBDD0]">
                {item.insight}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges */}
      <section className="rounded-[18px] border border-[#F0C5DA] dark:border-[#59345F] bg-white/85 dark:bg-[#321D3E]/84 p-6 sm:p-7">
        <h2 className="font-display italic text-[26px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE] mb-4">
          Thách thức gặp phải và cách vượt qua
        </h2>
        <div className="divide-y divide-dashed divide-[#EFC2D7] dark:divide-[#5C3662]">
          {viewData.challenges.map((row, idx) => (
            <div key={row.id} className="py-4 first:pt-0 last:pb-0 space-y-1">
              <p className="text-xs font-semibold tabular-nums text-[#C8437E] dark:text-[#FFB3D3]">
                Thách thức 0{idx + 1}
              </p>
              <h3 className="font-display italic text-[21px] font-semibold text-[#7A254F] dark:text-[#FFE8F2]">
                {row.challenge}
              </h3>
              <p className="text-[14px] leading-[1.75] text-[#6B4055] dark:text-[#DFBDD0]">
                <strong className="text-[#7A254F] dark:text-[#FFE8F2]">Cách giải quyết:</strong>{' '}
                {row.solution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fairytale Closing Banner */}
      <figure className="relative w-full aspect-[21/7] rounded-[18px] overflow-hidden border border-[#F0C2D7] dark:border-[#59345F] shadow-[0_14px_30px_-20px_rgba(168,52,106,0.3)]">
        <img
          src="/assets/aistudio/IMG_4240_2ae8b4aa.JPG"
          alt="Bầu trời mây hồng xanh lấp lánh sao"
          className="w-full h-full object-cover object-center dark:hidden"
        />
        <img
          src="/assets/aistudio/IMG_4239_bb399f80.JPG"
          alt="Bầu trời đêm đầy sao tím xanh"
          className="hidden dark:block w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#5A1E3D]/22 via-transparent to-transparent"
        />
      </figure>

      {/* Closing Signature */}
      <section className="pt-4 border-t border-[#F0C2D7] dark:border-[#54325C] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2 max-w-[58ch]">
          <h2 className="font-display italic text-[23px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE]">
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
            <p className="text-[14.5px] leading-[1.8] text-[#6B4055] dark:text-[#DFBDD0]">
              {viewData.futureDirection}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3.5 shrink-0">
          <div className="floating-orb-badge w-12 h-12 rounded-full flex items-center justify-center font-display italic font-bold text-white text-base">
            {profile.sealChar || 'PT'}
          </div>
          <div>
            <p className="font-display italic text-xl font-semibold text-[#7A254F] dark:text-[#FFE8F2] leading-tight">
              {profile.name}
            </p>
            <p className="text-xs tabular-nums text-[#7E5369] dark:text-[#CFA6BC]">
              MSV {profile.studentId}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
