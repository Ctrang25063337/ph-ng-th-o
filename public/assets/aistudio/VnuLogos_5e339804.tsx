import React from 'react';

interface VnuLogosProps {
  compact?: boolean;
  className?: string;
}

/**
 * Clean inline SVG emblem lockup for ĐHQGHN (VNU) & Viện Đào tạo số và Khảo thí (VNU-IDT).
 * Zero external image dependencies so it always renders crisply in both Light and Dark themes.
 */
export const VnuLogos: React.FC<VnuLogosProps> = ({ compact = false, className = '' }) => {
  const heightClass = compact ? 'h-7' : 'h-10 sm:h-11';

  return (
    <div
      className={`inline-flex items-center gap-3 sm:gap-4 select-none ${className}`}
      aria-label="Đại học Quốc gia Hà Nội - Viện Đào tạo số và Khảo thí"
    >
      {/* VNU — Vietnam National University, Hanoi */}
      <svg
        viewBox="0 0 185 52"
        className={`${heightClass} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="25" cy="26" r="21" stroke="#1E7B48" strokeWidth="1.6" className="dark:stroke-[#5FAF83]" />
        <path
          d="M14 31 C18 27, 22 27, 25 30 C28 27, 32 27, 36 31 L36 36 C32 33, 28 33, 25 36 C22 33, 18 33, 14 36 Z"
          stroke="#1E7B48"
          strokeWidth="1.3"
          fill="none"
          className="dark:stroke-[#5FAF83]"
        />
        <text
          x="25"
          y="23"
          textAnchor="middle"
          fill="#1E7B48"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#5FAF83]"
        >
          ĐHQGHN
        </text>

        {/* Bold VNU wordmark */}
        <text
          x="52"
          y="29"
          fill="#1E7B48"
          fontSize="24"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-0.5"
          className="dark:fill-[#6CC492]"
        >
          VNU
        </text>
        <text
          x="87"
          y="11"
          fill="#1E7B48"
          fontSize="5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#6CC492]"
        >
          Since 1906
        </text>
        {/* Subtle stylized heritage emblem beside VNU */}
        <polygon points="113,18 117,28 109,28" fill="#D99B26" opacity="0.9" />
        <rect x="106" y="13" width="12" height="5" fill="#B83B32" opacity="0.9" />

        {/* Subtitle lines */}
        <text
          x="52"
          y="39"
          fill="#1E7B48"
          fontSize="6.3"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#9ED3B4]"
        >
          ĐẠI HỌC QUỐC GIA HÀ NỘI
        </text>
        <text
          x="52"
          y="47"
          fill="#5E5C58"
          fontSize="5.4"
          fontWeight="500"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#A8A39A]"
        >
          Vietnam National University, Hanoi
        </text>
      </svg>

      {/* Subtle hairline divider */}
      <span className="h-7 w-[1px] bg-[#CBD6CD] dark:bg-[#2A434C]" aria-hidden="true" />

      {/* VNU-IDT — Institute of Digital Education and Testing */}
      <svg
        viewBox="0 0 185 52"
        className={`${heightClass} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="24" cy="26" r="20" stroke="#1E7B48" strokeWidth="1.5" className="dark:stroke-[#5FAF83]" />
        <path
          d="M14 29 C17 26, 21 26, 24 28 C27 26, 31 26, 34 29 L34 34 C31 32, 27 32, 24 34 C21 32, 17 32, 14 34 Z"
          stroke="#1E7B48"
          strokeWidth="1.2"
          fill="none"
          className="dark:stroke-[#5FAF83]"
        />
        {/* Digital signal arcs */}
        <path d="M29 14 C34 15, 37 19, 37 24" stroke="#4A6B61" strokeWidth="1.2" strokeLinecap="round" className="dark:stroke-[#7BB3A3]" />
        <path d="M29 17.5 C32 18.5, 33.5 21, 33.5 24" stroke="#4A6B61" strokeWidth="1.2" strokeLinecap="round" className="dark:stroke-[#7BB3A3]" />
        <circle cx="24" cy="19" r="1.8" fill="#1E7B48" className="dark:fill-[#6CC492]" />
        <text
          x="24"
          y="25.5"
          textAnchor="middle"
          fill="#1E7B48"
          fontSize="5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#6CC492]"
        >
          VNU-IDT
        </text>

        <text
          x="130"
          y="12"
          fill="#1E7B48"
          fontSize="4.8"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#6CC492]"
        >
          Since 1995
        </text>
        <text
          x="50"
          y="27"
          fill="#1E7B48"
          fontSize="16"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.3"
          className="dark:fill-[#6CC492]"
        >
          VNU - IDT
        </text>
        <text
          x="50"
          y="38"
          fill="#1E7B48"
          fontSize="5.8"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#9ED3B4]"
        >
          VIỆN ĐÀO TẠO SỐ VÀ KHẢO THÍ
        </text>
        <text
          x="50"
          y="46"
          fill="#5E5C58"
          fontSize="5.1"
          fontWeight="500"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#A8A39A]"
        >
          Institute of Digital Education and Testing
        </text>
      </svg>
    </div>
  );
};
