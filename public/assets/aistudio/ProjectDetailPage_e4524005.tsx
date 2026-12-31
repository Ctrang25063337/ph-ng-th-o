import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ImagePlus,
  Link2,
  Plus,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import { PracticeStep, ProjectItem } from '../types';
import { ScrollReveal, WeekSixPlate } from './AmbientMotion';
import { RichText, SafeImage } from './RichText';
import { StickerBadge, StickerName, TwinkleStar } from './StickerBadge';

const WEEK_STICKERS: Record<number, StickerName> = {
  1: 'finn_crayon',
  2: 'jake_crayon',
  3: 'bmo_mint',
  4: 'lady_crayon',
  5: 'pb',
  6: 'lsp_pastel',
};

interface ProjectDetailPageProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
  onBack: () => void;
  onNavigateProject: (projectId: string) => void;
  onSaveProject: (updated: ProjectItem) => void;
  onOpenLightbox: (src: string, caption?: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  prevProject,
  nextProject,
  onBack,
  onNavigateProject,
  onSaveProject,
  onOpenLightbox,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ProjectItem>(project);

  useEffect(() => {
    setDraft(project);
    setIsEditing(false);
  }, [project]);

  const handleStepChange = (stepId: string, patch: Partial<PracticeStep>) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps.map((s) => (s.id === stepId ? { ...s, ...patch } : s)),
    }));
  };

  const handleUploadStepImage = (stepId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleStepChange(stepId, {
          evidenceImage: reader.result,
          evidenceCaption: `Minh chứng — ${file.name}`,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddStep = () => {
    const nextNum = String(draft.steps.length + 1);
    setDraft((prev) => ({
      ...prev,
      steps: [
        ...prev.steps,
        {
          id: `step-${Date.now()}`,
          number: nextNum,
          title: 'Bước thực hành mới',
          description: 'Mô tả thao tác chi tiết và dùng dấu **hai sao** để in đậm ý chính.',
          links: [],
        },
      ],
    }));
  };

  const handleRemoveStep = (stepId: string) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps
        .filter((s) => s.id !== stepId)
        .map((s, idx) => ({ ...s, number: String(idx + 1) })),
    }));
  };

  const handleAddLink = (stepId: string) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps.map((s) =>
        s.id === stepId
          ? {
              ...s,
              links: [
                ...(s.links || []),
                { id: `lnk-${Date.now()}`, label: 'Tài liệu minh chứng', url: 'https://' },
              ],
            }
          : s
      ),
    }));
  };

  const handleLinkChange = (
    stepId: string,
    linkId: string,
    field: 'label' | 'url',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps.map((s) =>
        s.id === stepId
          ? {
              ...s,
              links: (s.links || []).map((l) =>
                l.id === linkId ? { ...l, [field]: value } : l
              ),
            }
          : s
      ),
    }));
  };

  const handleRemoveLink = (stepId: string, linkId: string) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps.map((s) =>
        s.id === stepId
          ? { ...s, links: (s.links || []).filter((l) => l.id !== linkId) }
          : s
      ),
    }));
  };

  const handleSave = () => {
    onSaveProject(draft);
    setIsEditing(false);
  };

  const inputClass =
    'w-full px-3.5 py-2 text-sm bg-[#FAF8F2] dark:bg-[#14232B] text-[#20302B] dark:text-[#F2EFE6] ' +
    'border border-[#CBD6CD] dark:border-[#2A434C] rounded-[4px] ' +
    'focus:outline-none focus:border-[#C6433A] dark:focus:border-[#EAB349]';

  const viewData = isEditing ? draft : project;

  return (
    <article className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[880px]">
      {/* Breadcrumb & Edit */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#CBD6CD] dark:border-[#2A434C] no-print">
        <button
          type="button"
          onClick={onBack}
          className="brush-link inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#4E645D] dark:text-[#9FB5AE] hover:text-[#20302B] dark:hover:text-[#F2EFE6] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
          <span>Dự án / Bài {project.week} ({project.code})</span>
        </button>
      </div>

      {/* Article Header + Vertical Tarot Cover Plate */}
      <header className="pt-8 pb-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-ink-in">
        <div className="md:col-span-8 space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E645D] dark:text-[#9FB5AE]">
              <span className="font-semibold tabular-nums text-[#C6433A] dark:text-[#EAB349]">
                Chặng 0{viewData.week} · Tệp {viewData.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#2D7D6D] dark:text-[#5BB8A2]">{viewData.shortCategory}</span>
              <TwinkleStar color="#F7C948" className="w-4 h-4 ml-1" />
              <StickerBadge
                name={WEEK_STICKERS[viewData.week] || 'bmo_mint'}
                className="w-10 h-10 ml-1"
                tilt={viewData.week % 2 === 0 ? 6 : -6}
              />
            </div>

            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className={`${inputClass} font-display italic text-2xl font-semibold`}
                />
                <input
                  type="text"
                  value={draft.subtitle}
                  onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                  className={inputClass}
                />
              </div>
            ) : (
              <>
                <h1 className="font-display italic font-semibold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.12] text-[#20302B] dark:text-[#F2EFE6] text-balance">
                  {viewData.title}
                </h1>
                <p className="text-sm text-[#4E645D] dark:text-[#9FB5AE]">{viewData.subtitle}</p>
              </>
            )}
          </div>

          {/* Chủ đề bài thực hành */}
          <ScrollReveal>
            <section className="py-6 px-6 rounded-[8px] bg-[#F1F5EE]/85 dark:bg-[#14232B]/70 border border-[#CBD6CD] dark:border-[#2A434C]">
              <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                Chủ đề bài thực hành {viewData.code}
              </h2>

              {isEditing ? (
                <textarea
                  rows={4}
                  value={draft.objectives.join('\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      objectives: e.target.value.split('\n').filter((line) => line.trim()),
                    })
                  }
                  className={`${inputClass} mt-3`}
                />
              ) : (
                <ol className="mt-3 space-y-2.5">
                  {viewData.objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm md:text-[14.5px] leading-[1.72] text-[#20302B]/90 dark:text-[#F2EFE6]/88"
                    >
                      <span className="tabular-nums text-xs font-semibold text-[#C6433A] dark:text-[#EAB349] pt-1 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </ScrollReveal>
        </div>

        {/* Right vertical tarot art card */}
        <figure className="md:col-span-4 max-w-[260px] mx-auto md:mx-0 md:ml-auto w-full">
          <div
            className={`aspect-[9/16] w-full overflow-hidden rounded-[10px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE] dark:bg-[#1B2E36] shadow-sm ${
              viewData.coverImage ? 'group relative cursor-pointer' : ''
            }`}
            onClick={() => {
              if (viewData.coverImage) {
                onOpenLightbox(viewData.coverImage, viewData.coverCaption || viewData.title);
              }
            }}
          >
            {viewData.hasCustomSvgPlate ? (
              <WeekSixPlate />
            ) : (
              <>
                <SafeImage
                  src={viewData.coverImage}
                  alt={viewData.coverCaption || viewData.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                />
                {viewData.coverImage && (
                  <span className="no-print absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] bg-[#14232B]/75 text-[#F2EFE6] opacity-0 group-hover:opacity-100 transition-opacity rounded-[4px]">
                    <ZoomIn className="w-3 h-3" />
                    <span>Phóng to</span>
                  </span>
                )}
              </>
            )}
          </div>
          {viewData.coverCaption && (
            <figcaption className="mt-2 text-[11.5px] leading-relaxed text-[#4E645D] dark:text-[#9FB5AE] text-center">
              {viewData.coverCaption}
            </figcaption>
          )}
        </figure>
      </header>

      {/* Các bước thực hành */}
      <section className="mb-12">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-display italic text-2xl md:text-[26px] font-semibold text-[#20302B] dark:text-[#F2EFE6]">
            Các bước thực hành
          </h2>
          {isEditing && (
            <button
              type="button"
              onClick={handleAddStep}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#C6433A] text-[#C6433A] dark:border-[#E05C4F] dark:text-[#E05C4F] rounded-[2px] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm bước</span>
            </button>
          )}
        </div>

        <div className="divide-y divide-dashed divide-[#CBD6CD] dark:divide-[#2A434C] border-t border-b border-[#CBD6CD] dark:border-[#2A434C]">
          {viewData.steps.map((step) => (
            <ScrollReveal key={step.id}>
              <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6">
                <div className="md:col-span-2 flex md:flex-col items-center md:items-start justify-between">
                  <span className="font-display italic text-3xl font-semibold tabular-nums text-[#C6433A]/85 dark:text-[#E05C4F]/90 leading-none">
                    {String(step.number).padStart(2, '0')}
                  </span>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(step.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#4E645D] hover:text-[#C6433A] cursor-pointer mt-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  )}
                </div>

                <div className="md:col-span-10 space-y-3">
                  {isEditing ? (
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => handleStepChange(step.id, { title: e.target.value })}
                        className={`${inputClass} font-medium`}
                      />
                      <textarea
                        rows={3}
                        value={step.description}
                        onChange={(e) =>
                          handleStepChange(step.id, { description: e.target.value })
                        }
                        className={inputClass}
                      />
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#CBD6CD] dark:border-[#2A434C] text-[#20302B] dark:text-[#F2EFE6] hover:border-[#C6433A] cursor-pointer rounded-[2px]">
                          <ImagePlus className="w-3.5 h-3.5" />
                          <span>Tải ảnh minh chứng</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleUploadStepImage(step.id, e.target.files?.[0])
                            }
                            className="sr-only"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handleAddLink(step.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#CBD6CD] dark:border-[#2A434C] text-[#20302B] dark:text-[#F2EFE6] hover:border-[#C6433A] cursor-pointer rounded-[2px]"
                        >
                          <Link2 className="w-3.5 h-3.5" />
                          <span>Thêm đường link</span>
                        </button>
                        {step.evidenceImage && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStepChange(step.id, {
                                evidenceImage: undefined,
                                evidenceCaption: undefined,
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs text-[#4E645D] hover:text-[#C6433A] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Gỡ ảnh</span>
                          </button>
                        )}
                      </div>
                      {(step.links || []).map((lnk) => (
                        <div key={lnk.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                          <input
                            type="text"
                            value={lnk.label}
                            onChange={(e) =>
                              handleLinkChange(step.id, lnk.id, 'label', e.target.value)
                            }
                            placeholder="Tên hiển thị"
                            className={`${inputClass} sm:col-span-5 text-xs`}
                          />
                          <input
                            type="url"
                            value={lnk.url}
                            onChange={(e) =>
                              handleLinkChange(step.id, lnk.id, 'url', e.target.value)
                            }
                            placeholder="https://..."
                            className={`${inputClass} sm:col-span-6 text-xs`}
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveLink(step.id, lnk.id)}
                            aria-label="Xóa liên kết"
                            className="sm:col-span-1 flex justify-center p-2 text-[#4E645D] hover:text-[#C6433A] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <h3 className="font-display italic text-xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
                        Bước {step.number}. {step.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.82] text-[#20302B]/88 dark:text-[#F2EFE6]/84 whitespace-pre-line">
                        <RichText text={step.description} />
                      </p>

                      {step.table && (
                        <div className="pt-2 overflow-x-auto rounded-[8px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#FAF8F2]/90 dark:bg-[#14232B]/75">
                          <table className="w-full text-left border-collapse text-[12.5px] sm:text-[13px] leading-relaxed">
                            <thead>
                              <tr className="bg-[#E6F1ED] dark:bg-[#1D353C] border-b border-[#CBD6CD] dark:border-[#2A434C]">
                                {step.table.headers.map((head, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3 py-2.5 font-semibold text-[#20302B] dark:text-[#F2EFE6] whitespace-nowrap first:text-center"
                                  >
                                    {head}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-dashed divide-[#CBD6CD] dark:divide-[#2A434C]">
                              {step.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-[#F1F5EE]/75 dark:hover:bg-[#1B2E36]/65 transition-colors align-top"
                                >
                                  {row.map((cell, cIdx) => {
                                    const isBadge =
                                      cell === 'Rất cao' || cell === 'Cao';
                                    return (
                                      <td
                                        key={cIdx}
                                        className={`px-3 py-2.5 text-[#20302B]/88 dark:text-[#F2EFE6]/86 ${
                                          cIdx === 0
                                            ? 'text-center tabular-nums font-semibold text-[#2D7D6D] dark:text-[#5BB8A2] w-10'
                                            : ''
                                        }`}
                                      >
                                        {isBadge ? (
                                          <span
                                            className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                                              cell === 'Rất cao'
                                                ? 'bg-[#2D7D6D]/14 text-[#2D7D6D] dark:bg-[#5BB8A2]/20 dark:text-[#5BB8A2]'
                                                : 'bg-[#C98F24]/16 text-[#9B6B12] dark:bg-[#EAB349]/20 dark:text-[#EAB349]'
                                            }`}
                                          >
                                            {cell}
                                          </span>
                                        ) : (
                                          cell
                                        )}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {step.tableNote && (
                        <p className="text-[13.5px] leading-[1.78] text-[#4E645D] dark:text-[#9FB5AE] italic pt-1">
                          {step.tableNote}
                        </p>
                      )}

                      {step.references && step.references.length > 0 && (
                        <ol className="pt-2 space-y-2.5 text-[13px] sm:text-[13.5px] leading-[1.72] text-[#20302B]/88 dark:text-[#F2EFE6]/85 pl-5 list-decimal">
                          {step.references.map((ref, refIdx) => {
                            const urlMatch = ref.match(/(https?:\/\/[^\s)]+)/);
                            if (!urlMatch) {
                              return <li key={refIdx}>{ref}</li>;
                            }
                            const url = urlMatch[1].replace(/[.,;]+$/, '');
                            const [before, after] = ref.split(urlMatch[1]);
                            return (
                              <li key={refIdx} className="break-words">
                                {before}
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#2D7D6D] dark:text-[#5BB8A2] hover:text-[#C6433A] dark:hover:text-[#EAB349] underline decoration-current/40 hover:decoration-current break-all"
                                >
                                  {url}
                                </a>
                                {after}
                              </li>
                            );
                          })}
                        </ol>
                      )}

                      {step.evidenceImage && (
                        <figure className="pt-2">
                          <div
                            onClick={() =>
                              onOpenLightbox(
                                step.evidenceImage!,
                                step.evidenceCaption || step.title
                              )
                            }
                            className="group relative inline-flex max-w-full rounded-[8px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE]/70 dark:bg-[#1B2E36]/70 p-2 cursor-pointer"
                          >
                            <SafeImage
                              src={step.evidenceImage}
                              alt={step.evidenceCaption || step.title}
                              className="max-h-[480px] w-auto object-contain rounded-[4px] group-hover:scale-[1.02] transition-transform duration-700"
                            />
                            <span className="no-print absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] bg-[#14232B]/75 text-[#F2EFE6] opacity-0 group-hover:opacity-100 transition-opacity rounded-[4px]">
                              <ZoomIn className="w-3 h-3" />
                              <span>Xem lớn</span>
                            </span>
                          </div>
                          {step.evidenceCaption && (
                            <figcaption className="mt-1.5 text-xs text-[#4E645D] dark:text-[#9FB5AE]">
                              {step.evidenceCaption}
                            </figcaption>
                          )}
                        </figure>
                      )}

                      {step.evidenceImages && step.evidenceImages.length > 0 && (
                        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {step.evidenceImages.map((img, imgIdx) => {
                            const isOddLast =
                              step.evidenceImages!.length % 2 === 1 &&
                              imgIdx === step.evidenceImages!.length - 1;
                            return (
                              <figure
                                key={imgIdx}
                                className={`min-w-0 ${isOddLast ? 'sm:col-span-2' : ''}`}
                              >
                                <div
                                  onClick={() =>
                                    onOpenLightbox(img.src, img.caption || step.title)
                                  }
                                  className="group relative flex justify-center w-full rounded-[8px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE]/70 dark:bg-[#1B2E36]/70 p-2 cursor-pointer"
                                >
                                  <SafeImage
                                    src={img.src}
                                    alt={img.caption || step.title}
                                    className={`${
                                      isOddLast ? 'max-h-[440px]' : 'max-h-[360px]'
                                    } w-auto max-w-full object-contain rounded-[4px] group-hover:scale-[1.02] transition-transform duration-700`}
                                  />
                                  <span className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] bg-[#14232B]/75 text-[#F2EFE6] opacity-0 group-hover:opacity-100 transition-opacity rounded-[4px]">
                                    <ZoomIn className="w-3 h-3" />
                                    <span>Xem lớn</span>
                                  </span>
                                </div>
                                {img.caption && (
                                  <figcaption className="mt-1.5 text-xs text-[#4E645D] dark:text-[#9FB5AE]">
                                    {img.caption}
                                  </figcaption>
                                )}
                              </figure>
                            );
                          })}
                        </div>
                      )}

                      {step.links && step.links.length > 0 && (
                        <div className="pt-1 flex flex-col gap-1.5">
                          {step.links.map((lnk) => (
                            <a
                              key={lnk.id}
                              href={lnk.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-2 text-sm text-[#2D7D6D] dark:text-[#5BB8A2] hover:text-[#C6433A] dark:hover:text-[#E05C4F] transition-colors w-fit"
                            >
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span className="border-b border-current/40 group-hover:border-current pb-[1px]">
                                {lnk.label}
                              </span>
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Tổng kết bài */}
      <ScrollReveal variant="unroll">
        <section className="py-7 px-6 md:px-8 rounded-[4px] bg-[#F1F5EE]/85 dark:bg-[#14232B]/70 border border-[#CBD6CD] dark:border-[#2A434C] mb-10">
          <p className="text-xs font-medium text-[#C98F24] dark:text-[#EAB349]">
            Tổng kết & bài học rút ra
          </p>
          <h2 className="mt-1 font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
            Tự đánh giá bài {viewData.code}
          </h2>
          {isEditing ? (
            <textarea
              rows={3}
              value={draft.conclusion}
              onChange={(e) => setDraft({ ...draft, conclusion: e.target.value })}
              className={`${inputClass} mt-3`}
            />
          ) : (
            <p className="mt-3 text-[14.5px] leading-[1.82] text-[#20302B]/90 dark:text-[#F2EFE6]/88">
              {viewData.conclusion}
            </p>
          )}
          <p className="mt-4 pt-3 border-t border-dashed border-[#CBD6CD] dark:border-[#2A434C] text-xs text-[#4E645D] dark:text-[#9FB5AE]">
            <strong className="text-[#20302B] dark:text-[#F2EFE6]">Trọng tâm & công cụ:</strong>{' '}
            {viewData.toolsUsed.join(' · ')}
          </p>
        </section>
      </ScrollReveal>

      {/* Prev / Next */}
      <nav
        aria-label="Chuyển bài"
        className="pt-6 border-t border-[#CBD6CD] dark:border-[#2A434C] flex flex-col sm:flex-row justify-between gap-5 no-print"
      >
        {prevProject ? (
          <button
            type="button"
            onClick={() => onNavigateProject(prevProject.id)}
            className="group text-left cursor-pointer space-y-0.5"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#4E645D] dark:text-[#9FB5AE]">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Bài trước · {prevProject.code}</span>
            </span>
            <p className="font-display italic text-lg font-semibold text-[#20302B] dark:text-[#F2EFE6] group-hover:text-[#C6433A] dark:group-hover:text-[#E05C4F]">
              {prevProject.title}
            </p>
          </button>
        ) : (
          <div />
        )}

        {nextProject ? (
          <button
            type="button"
            onClick={() => onNavigateProject(nextProject.id)}
            className="group text-left sm:text-right cursor-pointer space-y-0.5"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#4E645D] dark:text-[#9FB5AE]">
              <span>Bài tiếp theo · {nextProject.code}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
            <p className="font-display italic text-lg font-semibold text-[#20302B] dark:text-[#F2EFE6] group-hover:text-[#C6433A] dark:group-hover:text-[#E05C4F]">
              {nextProject.title}
            </p>
          </button>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
};
