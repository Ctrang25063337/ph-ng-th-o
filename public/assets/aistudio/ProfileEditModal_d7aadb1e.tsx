import React, { useEffect, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { ProfileData } from '../types';

interface ProfileEditModalProps {
  isOpen: boolean;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  profile,
  onSave,
  onResetAll,
  onClose,
}) => {
  const [draft, setDraft] = useState<ProfileData>(profile);

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePortraitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, portraitUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const inputClass =
    'w-full px-3.5 py-2 text-sm bg-[#FAF8F2] dark:bg-[#14232B] text-[#20302B] dark:text-[#F2EFE6] ' +
    'border border-[#CBD6CD] dark:border-[#2A434C] rounded-[2px] ' +
    'focus:outline-none focus:border-[#C6433A] dark:focus:border-[#E05C4F]';

  const labelClass = 'block text-xs font-medium text-[#4E645D] dark:text-[#9FB5AE] mb-1.5';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa thông tin sinh viên"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#14232B]/65 backdrop-blur-sm flex items-center justify-center p-4 no-print"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FAF8F2] dark:bg-[#1B2E36]
          border border-[#CBD6CD] dark:border-[#2A434C] p-6 md:p-8 rounded-[4px]"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#CBD6CD] dark:border-[#2A434C]">
          <div>
            <h2 className="font-display italic text-2xl font-semibold text-[#20302B] dark:text-[#F2EFE6]">
              Chỉnh sửa thông tin cá nhân
            </h2>
            <p className="text-xs text-[#4E645D] dark:text-[#9FB5AE] mt-1">
              Lưu tự động trên trình duyệt của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 flex items-center justify-center border border-[#CBD6CD] dark:border-[#2A434C]
              text-[#4E645D] dark:text-[#9FB5AE] hover:text-[#20302B] cursor-pointer rounded-[2px]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="pf-name">
                Họ và tên
              </label>
              <input
                id="pf-name"
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-msv">
                MSSV
              </label>
              <input
                id="pf-msv"
                type="text"
                value={draft.studentId}
                onChange={(e) => setDraft({ ...draft, studentId: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass} htmlFor="pf-major">
                Chuyên ngành
              </label>
              <input
                id="pf-major"
                type="text"
                value={draft.major}
                onChange={(e) => setDraft({ ...draft, major: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-code">
                Mã học phần
              </label>
              <input
                id="pf-code"
                type="text"
                value={draft.courseCode}
                onChange={(e) => setDraft({ ...draft, courseCode: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-class">
                Mã lớp
              </label>
              <input
                id="pf-class"
                type="text"
                value={draft.classCode}
                onChange={(e) => setDraft({ ...draft, classCode: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="pf-uni">
                Đơn vị đào tạo
              </label>
              <input
                id="pf-uni"
                type="text"
                value={draft.universityShort}
                onChange={(e) => setDraft({ ...draft, universityShort: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-seal">
                Ký hiệu huy hiệu (ví dụ: TT)
              </label>
              <input
                id="pf-seal"
                type="text"
                maxLength={2}
                value={draft.sealChar}
                onChange={(e) => setDraft({ ...draft, sealChar: e.target.value })}
                className={`${inputClass} font-display italic text-center font-semibold`}
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="pf-about">
              Giới thiệu bản thân
            </label>
            <textarea
              id="pf-about"
              rows={4}
              value={draft.aboutParagraph}
              onChange={(e) => setDraft({ ...draft, aboutParagraph: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="pf-purpose">
              Mục tiêu của portfolio
            </label>
            <textarea
              id="pf-purpose"
              rows={3}
              value={draft.portfolioPurposeParagraph}
              onChange={(e) =>
                setDraft({ ...draft, portfolioPurposeParagraph: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#CBD6CD] dark:border-[#2A434C]">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#CBD6CD] dark:border-[#2A434C] text-xs font-medium text-[#20302B] dark:text-[#F2EFE6] hover:border-[#C6433A] cursor-pointer rounded-[2px]">
              <Upload className="w-3.5 h-3.5" />
              <span>Thay ảnh chân dung</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePortraitUpload}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={() => {
                onResetAll();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#4E645D] dark:text-[#9FB5AE] hover:text-[#C6433A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Khôi phục mặc định</span>
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#4E645D] hover:text-[#20302B] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="stamp-press px-5 py-2 text-sm font-medium bg-[#C6433A] dark:bg-[#E05C4F] text-[#FAF8F2] rounded-[2px] cursor-pointer"
            >
              Lưu hồ sơ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
