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
    'w-full px-3.5 py-2 text-sm bg-white dark:bg-[#1E1027] text-[#4B2A3B] dark:text-[#FAEBF2] ' +
    'border border-[#EBC0D5] dark:border-[#5C3662] rounded-[10px] ' +
    'focus:outline-none focus:border-[#D9588F] dark:focus:border-[#F289B5]';

  const labelClass = 'block text-xs font-medium text-[#7E5369] dark:text-[#DFBDD0] mb-1.5';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa thông tin sinh viên"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#261128]/58 backdrop-blur-sm flex items-center justify-center p-4 no-print"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFF7FB] dark:bg-[#2C1835]
          border border-[#F0C2D7] dark:border-[#59345F] p-6 md:p-8 rounded-[20px] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F0C2D7] dark:border-[#54325C]">
          <div>
            <h2 className="font-display italic text-[28px] font-semibold leading-tight text-[#8E2E5C] dark:text-[#FFE0EE]">
              Chỉnh sửa thông tin cá nhân
            </h2>
            <p className="text-xs text-[#7E5369] dark:text-[#CFA6BC] mt-1">
              Mọi thay đổi được lưu tự động trên trình duyệt của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[#EBC0D5] dark:border-[#5C3662]
              text-[#7E5369] dark:text-[#DFBDD0] hover:text-[#8E2E5C] dark:hover:text-white cursor-pointer"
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
                MSV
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
                onChange={(e) =>
                  setDraft({ ...draft, universityShort: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="pf-seal">
                Chữ cái đại diện (2 ký tự)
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
              onChange={(e) =>
                setDraft({ ...draft, aboutParagraph: e.target.value })
              }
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

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F0C2D7] dark:border-[#54325C]">
            <div className="flex items-center gap-3">
              <label className="soft-press inline-flex items-center gap-2 px-3.5 py-2 border border-[#EBC0D5] dark:border-[#5C3662] bg-white dark:bg-[#22122B] text-xs font-semibold text-[#6B2B4B] dark:text-[#FAEBF2] hover:border-[#D9588F] cursor-pointer rounded-[10px]">
                <Upload className="w-3.5 h-3.5" />
                <span>Tải ảnh chân dung</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePortraitUpload}
                  className="sr-only"
                />
              </label>
              {draft.portraitUrl && (
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, portraitUrl: undefined })}
                  className="text-xs text-[#7E5369] hover:text-[#C1437A] cursor-pointer"
                >
                  Gỡ ảnh
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onResetAll();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#7E5369] dark:text-[#CFA6BC] hover:text-[#C1437A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Khôi phục mặc định</span>
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#7E5369] dark:text-[#DFBDD0] hover:text-[#4B2A3B] dark:hover:text-white cursor-pointer"
            >
              Huỷ
            </button>
            <button
              type="submit"
              className="soft-press px-5 py-2 text-sm font-semibold bg-[#D9588F] hover:bg-[#C1437A] text-white rounded-[10px] cursor-pointer"
            >
              Lưu hồ sơ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
