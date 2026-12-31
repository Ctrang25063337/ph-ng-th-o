import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  ImagePlus,
  Link2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import { EvidenceImage, PracticeStep, ProjectItem } from '../types';
import { ProjectArtPlate } from './EditorialArt';
import { RichText, SafeImage } from './RichText';

interface ProjectDetailPageProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
  onBack: () => void;
  onNavigateProject: (projectId: string) => void;
  onSaveProject: (updated: ProjectItem) => void;
  onOpenLightbox: (images: EvidenceImage[], initialIndex?: number) => void;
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
  const [isEditingDoc, setIsEditingDoc] = useState(!project.docLink);
  const [docUrlInput, setDocUrlInput] = useState(project.docLink || '');
  const [docLabelInput, setDocLabelInput] = useState(project.docLinkLabel || '');
  const [docError, setDocError] = useState('');

  useEffect(() => {
    setDraft(project);
    setIsEditing(false);
    setIsEditingDoc(!project.docLink);
    setDocUrlInput(project.docLink || '');
    setDocLabelInput(project.docLinkLabel || '');
    setDocError('');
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
          description: 'Mô tả thao tác chi tiết và dùng dấu **hai sao** để nhấn mạnh ý chính.',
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

  const handleSaveDocLink = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = docUrlInput.trim();
    if (!raw) {
      setDocError('Vui lòng dán đường dẫn Google Docs trước khi lưu.');
      return;
    }
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const parsed = new URL(normalized);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setDocError('Đường dẫn cần bắt đầu bằng https:// hoặc http://');
        return;
      }
      const nextLabel =
        docLabelInput.trim() || `Tài liệu Google Docs — Bài ${project.code}`;
      onSaveProject({
        ...project,
        docLink: parsed.toString(),
        docLinkLabel: nextLabel,
      });
      setDocUrlInput(parsed.toString());
      setDocLabelInput(nextLabel);
      setDocError('');
      setIsEditingDoc(false);
    } catch {
      setDocError('Đường dẫn chưa đúng định dạng. Vui lòng kiểm tra lại.');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2 text-sm bg-white dark:bg-[#1E1027] text-[#4B2A3B] dark:text-[#FAEBF2] ' +
    'border border-[#EBC0D5] dark:border-[#5C3662] rounded-[10px] ' +
    'focus:outline-none focus:border-[#D9588F] dark:focus:border-[#F289B5]';

  const viewData = isEditing ? draft : project;

  const getStepGallery = (step: PracticeStep): EvidenceImage[] => {
    const items: EvidenceImage[] = [];
    if (step.evidenceImages && step.evidenceImages.length > 0) {
      items.push(...step.evidenceImages);
    }
    if (step.evidenceImage) {
      items.push({
        src: step.evidenceImage,
        caption: step.evidenceCaption || step.title,
        layout: 'wide',
      });
    }
    return items;
  };

  return (
    <article className="px-5 sm:px-9 md:px-12 py-9 md:py-12 max-w-[1000px] animate-fade-up">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F0C2D7] dark:border-[#54325C] no-print">
        <button
          type="button"
          onClick={onBack}
          className="iris-link gap-1.5 text-xs sm:text-sm font-medium text-[#7E5369] dark:text-[#DFBDD0] hover:text-[#8E2E5C] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Tổng quan / Bài {project.code}</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="pt-8 pb-9 grid grid-cols-1 md:grid-cols-12 gap-7 items-stretch">
        <div className="md:col-span-8 flex flex-col justify-between gap-5">
          <div>
            <div className="text-xs font-semibold tracking-[0.04em] flex flex-wrap items-center gap-2 text-[#7E5369] dark:text-[#CFA6BC]">
              <span className="tabular-nums text-[#D9588F] dark:text-[#F6B2CF]">
                Bài thực hành {viewData.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{viewData.shortCategory}</span>
            </div>

            {isEditing ? (
              <div className="mt-3 space-y-3">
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
                <h1 className="mt-2 font-display italic font-bold text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.12] text-[#8E2E5C] dark:text-[#FFE0EE] text-balance">
                  {viewData.title}
                </h1>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6B4055] dark:text-[#DFBDD0]">
                  {viewData.subtitle}
                </p>
              </>
            )}
          </div>

          <section className="rounded-[16px] border border-[#F0C5DA] dark:border-[#59345F] bg-white/85 dark:bg-[#321D3E]/84 p-5 sm:p-6">
            <h2 className="font-display italic text-[22px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE]">
              Mục tiêu bài thực hành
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
              <ol className="mt-3 space-y-2">
                {viewData.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.7] text-[#4B2A3B] dark:text-[#F5E0EC]"
                  >
                    <span className="tabular-nums font-semibold text-[#C8437E] dark:text-[#FFB3D3] shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>
                      <RichText text={obj} />
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>

        <figure className="md:col-span-4 flex flex-col">
          <div className="flex-1 min-h-[190px] w-full rounded-[16px] overflow-hidden border border-[#F0C5DA] dark:border-[#59345F] shadow-xs">
            <ProjectArtPlate artKey={viewData.artKey} code={viewData.code} />
          </div>
          {viewData.coverCaption && (
            <figcaption className="mt-2 text-[11.5px] leading-relaxed text-[#7E5369] dark:text-[#CFA6BC] text-center">
              {viewData.coverCaption}
            </figcaption>
          )}
        </figure>
      </header>

      {/* Steps */}
      <section className="mb-10">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-display italic text-[28px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE]">
            Nội dung &amp; các bước thực hiện
          </h2>
          {isEditing && (
            <button
              type="button"
              onClick={handleAddStep}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-[8px] border border-[#D9588F] text-[#8E2E5C] dark:text-[#F6B2CF] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm bước</span>
            </button>
          )}
        </div>

        <div className="space-y-6">
          {viewData.steps.map((step) => {
            const gallery = getStepGallery(step);
            const firstColIsNumeric =
              step.table !== undefined &&
              step.table.rows.length > 0 &&
              step.table.rows.every((r) => /^\d+$/.test((r[0] || '').trim()));

            return (
              <div
                key={step.id}
                className="rounded-[16px] border border-[#F0C5DA] dark:border-[#59345F] bg-white/88 dark:bg-[#321D3E]/86 p-5 sm:p-6 md:p-7 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-display italic text-[30px] sm:text-[34px] font-bold tabular-nums leading-none text-[#D9588F] dark:text-[#F6B2CF] shrink-0">
                      {step.number.padStart(2, '0')}
                    </span>
                    {!isEditing && (
                      <h3 className="font-display italic text-[22px] sm:text-[24px] font-semibold leading-snug text-[#7A254F] dark:text-[#FFE8F2]">
                        {step.title}
                      </h3>
                    )}
                  </div>

                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(step.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#7E5369] hover:text-[#C1437A] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xoá</span>
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {isEditing ? (
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => handleStepChange(step.id, { title: e.target.value })}
                        className={`${inputClass} font-semibold`}
                      />
                      <textarea
                        rows={4}
                        value={step.description}
                        onChange={(e) =>
                          handleStepChange(step.id, { description: e.target.value })
                        }
                        className={inputClass}
                      />
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[8px] border border-[#EBC0D5] dark:border-[#5C3662] text-[#6B2B4B] dark:text-[#F8E2EE] hover:border-[#D9588F] cursor-pointer">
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[8px] border border-[#EBC0D5] dark:border-[#5C3662] text-[#6B2B4B] dark:text-[#F8E2EE] hover:border-[#D9588F] cursor-pointer"
                        >
                          <Link2 className="w-3.5 h-3.5" />
                          <span>Thêm đường dẫn</span>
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
                            className="inline-flex items-center gap-1 text-xs text-[#7E5369] hover:text-[#C1437A] cursor-pointer"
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
                            aria-label="Xoá đường dẫn"
                            className="sm:col-span-1 flex items-center justify-center p-2 text-[#7E5369] hover:text-[#C1437A] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="text-[14.5px] leading-[1.82] text-[#4B2A3B] dark:text-[#F5E0EC] whitespace-pre-line">
                        <RichText text={step.description} />
                      </p>

                      {step.table && (
                        <div className="pt-1 overflow-x-auto rounded-[12px] border border-[#F0C5DA] dark:border-[#59345F]">
                          <table className="w-full text-left border-collapse text-[13px] leading-[1.6]">
                            <thead>
                              <tr className="bg-[#FFEAF3] dark:bg-[#3F234D] border-b border-[#F0C5DA] dark:border-[#59345F]">
                                {step.table.headers.map((head, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className={`px-3.5 py-2.5 font-semibold text-[#7A254F] dark:text-[#FFE8F2] ${
                                      hIdx === 0 && firstColIsNumeric
                                        ? 'text-center w-14 whitespace-nowrap'
                                        : 'whitespace-nowrap'
                                    }`}
                                  >
                                    {head}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-dashed divide-[#EFC2D7] dark:divide-[#59345F]">
                              {step.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-[#FFF5F9] dark:hover:bg-[#392045] transition-colors align-top"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3.5 py-2.5 text-[#4B2A3B] dark:text-[#F5E0EC] ${
                                        cIdx === 0
                                          ? firstColIsNumeric
                                            ? 'text-center tabular-nums font-semibold text-[#C8437E] dark:text-[#FFB3D3] w-14'
                                            : 'font-semibold text-[#7A254F] dark:text-[#FFD6E8] min-w-[110px]'
                                          : ''
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {step.tableNote && (
                        <p className="text-[13px] leading-relaxed text-[#7E5369] dark:text-[#CFA6BC] italic">
                          {step.tableNote}
                        </p>
                      )}

                      {step.references && step.references.length > 0 && (
                        <ol className="pt-1 space-y-2 text-[13.5px] leading-relaxed text-[#4B2A3B] dark:text-[#F5E0EC] pl-5 list-decimal">
                          {step.references.map((ref, idx) => {
                            const urlMatch = ref.match(/(https?:\/\/[^\s)]+)/);
                            if (!urlMatch) return <li key={idx}>{ref}</li>;
                            const url = urlMatch[1].replace(/[.,;]+$/, '');
                            const [before, after] = ref.split(urlMatch[1]);
                            return (
                              <li key={idx} className="break-words">
                                {before}
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#C8437E] dark:text-[#F6B2CF] underline decoration-current/40 hover:decoration-current break-all"
                                >
                                  {url}
                                </a>
                                {after}
                              </li>
                            );
                          })}
                        </ol>
                      )}

                      {/* Crisp Full-Clarity Evidence Gallery */}
                      {gallery.length > 0 && (
                        <div className="pt-2 space-y-4">
                          {gallery.map((img, gIdx) => {
                            const isPortrait = img.layout === 'portrait';
                            const isCompact = img.layout === 'compact';

                            return (
                              <figure key={`${step.id}-img-${gIdx}`} className="w-full">
                                <div
                                  onClick={() => onOpenLightbox(gallery, gIdx)}
                                  role="button"
                                  tabIndex={0}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      onOpenLightbox(gallery, gIdx);
                                    }
                                  }}
                                  aria-label={`Phóng to: ${img.caption || step.title}`}
                                  className={`group relative overflow-hidden rounded-[12px] border border-[#EBC0D5] dark:border-[#6A3F73] bg-white p-2 sm:p-2.5 shadow-[0_8px_24px_-14px_rgba(122,37,79,0.28)] transition-all hover:border-[#D9588F] cursor-pointer ${
                                    isCompact
                                      ? 'max-w-[300px] mx-auto'
                                      : isPortrait
                                      ? 'max-w-[440px] mx-auto'
                                      : 'w-full'
                                  }`}
                                >
                                  <SafeImage
                                    src={img.src}
                                    alt={img.caption || step.title}
                                    className="w-full h-auto object-contain rounded-[6px] block mx-auto"
                                  />

                                  <span className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-[#4B2038]/85 text-white rounded-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
                                    <ZoomIn className="w-3 h-3" />
                                    <span>
                                      Xem rõ {gallery.length > 1 ? `(${gIdx + 1}/${gallery.length})` : ''}
                                    </span>
                                  </span>
                                </div>

                                {img.caption && (
                                  <figcaption
                                    className={`mt-2 text-xs leading-relaxed text-[#7E5369] dark:text-[#DFBDD0] ${
                                      isPortrait || isCompact ? 'text-center max-w-lg mx-auto' : ''
                                    }`}
                                  >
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
                              className="inline-flex items-center gap-2 text-sm font-medium text-[#C8437E] dark:text-[#F6B2CF] hover:text-[#D9588F] dark:hover:text-[#F6C86E] w-fit"
                            >
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span className="border-b border-current/40 hover:border-current pb-[1px]">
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
            );
          })}
        </div>
      </section>

      {/* Conclusion card */}
      <section className="rounded-[18px] border border-[#F0C5DA] dark:border-[#59345F] bg-[#FFF1F7]/85 dark:bg-[#321D3E]/84 p-6 sm:p-7 mb-10">
        <p className="text-xs font-semibold tracking-[0.06em] text-[#D9588F] dark:text-[#F6B2CF]">
          Tổng kết &amp; nhận xét
        </p>
        <h2 className="mt-1 font-display italic text-[24px] font-semibold text-[#8E2E5C] dark:text-[#FFE0EE]">
          Điều rút ra sau bài {viewData.code}
        </h2>
        {isEditing ? (
          <textarea
            rows={3}
            value={draft.conclusion}
            onChange={(e) => setDraft({ ...draft, conclusion: e.target.value })}
            className={`${inputClass} mt-3`}
          />
        ) : (
          <p className="mt-3 text-[14.5px] leading-[1.82] text-[#4B2A3B] dark:text-[#F5E0EC]">
            {viewData.conclusion}
          </p>
        )}
        <p className="mt-4 pt-3 border-t border-dashed border-[#EBC0D5] dark:border-[#5C3662] text-xs text-[#7E5369] dark:text-[#DFBDD0]">
          <strong className="text-[#7A254F] dark:text-[#FFE8F2]">Công cụ chính:</strong>{' '}
          {viewData.toolsUsed.join(' · ')}
        </p>
      </section>

      {/* Report PDF & Google Docs Link section */}
      <section className="rounded-[18px] border border-[#EBC0D5] dark:border-[#623A6A] bg-white/86 dark:bg-[#2F1B3A]/86 p-5 sm:p-6 mb-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-[10px] bg-[#FFE8F2] dark:bg-[#492757] text-[#C8437E] dark:text-[#F6B2CF] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display italic text-[22px] font-semibold leading-tight text-[#8E2E5C] dark:text-[#FFE0EE]">
                Tài liệu &amp; Link bài làm · Bài {viewData.code}
              </h2>
              <p className="text-xs text-[#7E5369] dark:text-[#CFA6BC]">
                {project.docLink
                  ? 'Mở hoặc tải bản báo cáo gốc đầy đủ (PDF) và truy cập link Google Docs trực tuyến.'
                  : 'Mở hoặc tải bản báo cáo gốc đầy đủ (PDF) và gắn cố định link Google Docs trực tuyến.'}
              </p>
            </div>
          </div>
        </div>

        {project.reportPdfUrl && (
          <div className="rounded-[12px] border border-[#F0C5DA] dark:border-[#59345F] bg-[#FFF5F9] dark:bg-[#3A2147] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#5C2240] dark:text-[#FFE8F2] truncate">
                Bản báo cáo gốc đầy đủ — Bài {project.code} (PDF)
              </p>
              <p className="mt-0.5 text-xs text-[#7E5369] dark:text-[#DFBDD0] truncate">
                {project.reportPdfName || `Bai_${project.code}.pdf`}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 no-print">
              <a
                href={project.reportPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="soft-press inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-[9px] bg-[#D9588F] hover:bg-[#C1437A] text-white"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Mở báo cáo</span>
              </a>
              <a
                href={project.reportPdfUrl}
                download={project.reportPdfName || `Bai_${project.code}.pdf`}
                className="soft-press inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-[9px] border border-[#E6B3CB] dark:border-[#704478] bg-white dark:bg-[#2A1633] text-[#7A254F] dark:text-[#FFE8F2] hover:border-[#D9588F]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải PDF</span>
              </a>
            </div>
          </div>
        )}

        {project.docLink && !isEditingDoc ? (
          <div className="pt-3 border-t border-dashed border-[#F3D2E2] dark:border-[#53305C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#5C2240] dark:text-[#FFE8F2] truncate">
                {project.docLinkLabel || `Tài liệu Google Docs — Bài ${project.code}`}
              </p>
              <a
                href={project.docLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 block text-xs text-[#A34974] dark:text-[#F2B1CE] hover:underline truncate"
              >
                {project.docLink}
              </a>
            </div>
            <a
              href={project.docLink}
              target="_blank"
              rel="noopener noreferrer"
              className="soft-press shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-[10px] bg-[#D9588F] hover:bg-[#C1437A] text-white no-print"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Mở tài liệu</span>
            </a>
          </div>
        ) : (
          <form onSubmit={handleSaveDocLink} className="mt-4 pt-4 border-t border-[#F3D2E2] dark:border-[#53305C] space-y-2.5 no-print">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="text"
                value={docLabelInput}
                onChange={(e) => setDocLabelInput(e.target.value)}
                placeholder={`Tên hiển thị (VD: Báo cáo Bài ${project.code})`}
                className={`${inputClass} sm:col-span-4 text-xs sm:text-sm`}
              />
              <input
                type="text"
                value={docUrlInput}
                onChange={(e) => {
                  setDocUrlInput(e.target.value);
                  if (docError) setDocError('');
                }}
                placeholder="Dán link Google Docs (https://docs.google.com/...)"
                className={`${inputClass} sm:col-span-8 text-xs sm:text-sm`}
              />
            </div>

            {docError && (
              <p className="text-xs font-medium text-[#C1366C] dark:text-[#FF9FC6]">
                {docError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="submit"
                className="soft-press inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-[10px] bg-[#D9588F] hover:bg-[#C1437A] text-white cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Lưu cố định link Doc</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Chuyển bài thực hành"
        className="pt-6 border-t border-[#F0C2D7] dark:border-[#54325C] flex flex-col sm:flex-row justify-between gap-5 no-print"
      >
        {prevProject ? (
          <button
            type="button"
            onClick={() => onNavigateProject(prevProject.id)}
            className="group text-left cursor-pointer space-y-0.5"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#7E5369] dark:text-[#CFA6BC]">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Bài trước · {prevProject.code}</span>
            </span>
            <p className="font-display italic text-xl font-semibold text-[#8E2E5C] dark:text-[#FFE0EE] group-hover:text-[#D9588F] dark:group-hover:text-[#F6C86E]">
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
            <span className="inline-flex items-center gap-1 text-xs text-[#7E5369] dark:text-[#CFA6BC]">
              <span>Bài tiếp theo · {nextProject.code}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
            <p className="font-display italic text-xl font-semibold text-[#8E2E5C] dark:text-[#FFE0EE] group-hover:text-[#D9588F] dark:group-hover:text-[#F6C86E]">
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
