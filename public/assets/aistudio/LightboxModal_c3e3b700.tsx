import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SafeImage } from './RichText';

interface LightboxModalProps {
  imageSrc: string | null;
  caption?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  imageSrc,
  caption,
  onClose,
}) => {
  useEffect(() => {
    if (!imageSrc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [imageSrc, onClose]);

  if (!imageSrc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'Xem ảnh minh chứng'}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#14232B]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 no-print animate-ink-in"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng ảnh"
        className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center rounded-[2px]
          border border-[#F2EFE6]/25 text-[#F2EFE6] hover:bg-[#E05C4F] hover:border-[#E05C4F]
          transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full flex flex-col items-center gap-4"
      >
        <SafeImage
          src={imageSrc}
          alt={caption || 'Ảnh minh chứng'}
          className="max-h-[78vh] w-auto object-contain border border-[#F2EFE6]/15"
        />
        {caption && (
          <p className="text-xs sm:text-sm text-[#F2EFE6]/85 text-center max-w-2xl leading-relaxed">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
};
