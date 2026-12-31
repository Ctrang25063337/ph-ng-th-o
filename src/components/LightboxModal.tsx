import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { EvidenceImage } from '../types';
import { SafeImage } from './RichText';

interface LightboxModalProps {
  images: EvidenceImage[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  currentIndex,
  onChangeIndex,
  onClose,
}) => {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = images.length > 0 && currentIndex >= 0 && currentIndex < images.length;
  const active = isOpen ? images[currentIndex] : null;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex, images]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, hasMultiple, currentIndex, images.length, onChangeIndex, onClose]);

  if (!isOpen || !active) return null;

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChangeIndex((currentIndex - 1 + images.length) % images.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChangeIndex((currentIndex + 1) % images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.caption || 'Xem ảnh minh chứng'}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1B0C1F]/94 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6 no-print"
    >
      {/* Top toolbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl flex items-center justify-between gap-3 pb-3"
      >
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FFEBF4]/90">
          {hasMultiple && (
            <span className="tabular-nums px-2.5 py-1 rounded-full bg-white/12 border border-white/20">
              {currentIndex + 1} / {images.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Thu nhỏ ảnh' : 'Phóng to chi tiết'}
            title={zoomed ? 'Thu nhỏ' : 'Phóng to chi tiết'}
            className="h-10 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-medium
              border border-white/25 bg-white/10 text-white hover:bg-[#D9588F] hover:border-[#D9588F]
              transition-colors cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            <span className="hidden sm:inline">{zoomed ? 'Thu về vừa khung' : 'Phóng to 160%'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng ảnh"
            className="w-10 h-10 flex items-center justify-center rounded-full
              border border-white/25 bg-white/10 text-white hover:bg-[#D9588F] hover:border-[#D9588F]
              transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl flex-1 min-h-0 flex items-center justify-center"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Ảnh trước"
            className="z-10 absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full
              flex items-center justify-center border border-white/25 bg-[#2A132F]/80 text-white
              hover:bg-[#D9588F] hover:border-[#D9588F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          className={`w-full h-full flex items-center justify-center rounded-[14px] ${
            zoomed ? 'overflow-auto items-start justify-start p-4' : 'overflow-hidden p-1'
          }`}
        >
          <div
            onClick={() => setZoomed((z) => !z)}
            className={`bg-white rounded-[10px] p-1.5 sm:p-2 shadow-2xl border border-white/30 transition-all cursor-zoom-in ${
              zoomed ? 'cursor-zoom-out max-w-none' : 'max-h-[74vh] max-w-full flex items-center justify-center'
            }`}
          >
            <SafeImage
              src={active.src}
              alt={active.caption || 'Ảnh minh chứng'}
              className={
                zoomed
                  ? 'w-[140vw] max-w-[1700px] h-auto object-contain rounded-[6px]'
                  : 'max-h-[71vh] max-w-full w-auto h-auto object-contain rounded-[6px]'
              }
            />
          </div>
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Ảnh tiếp theo"
            className="z-10 absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full
              flex items-center justify-center border border-white/25 bg-[#2A132F]/80 text-white
              hover:bg-[#D9588F] hover:border-[#D9588F] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption */}
      {active.caption && (
        <p
          onClick={(e) => e.stopPropagation()}
          className="pt-3 text-xs sm:text-sm text-[#FFEBF4]/92 text-center max-w-3xl leading-relaxed"
        >
          {active.caption}
        </p>
      )}
    </div>
  );
};
