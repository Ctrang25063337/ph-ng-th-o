import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProjectItem, ReflectionData } from '../types';
import { ScrollReveal, WeekSixPlate } from './AmbientMotion';
import { SafeImage } from './RichText';
import { StickerBadge, TwinkleStar } from './StickerBadge';

interface ProjectsPageProps {
  projects: ProjectItem[];
  reflection: ReflectionData;
  onSelectProject: (projectId: string) => void;
  onOpenReflection: () => void;
}

type WeekFilter = 'all' | 'early' | 'late';

interface RadarAxis {
  labelLines: string[];
  value: number; // 0..100
  weekCode: string;
  projectId: string;
  description: string;
}

const RADAR_AXES: RadarAxis[] = [
  {
    labelLines: ['Quản lý dữ liệu'],
    value: 92,
    weekCode: '1.4',
    projectId: 'bai-1',
    description: 'Cây thư mục chuẩn hóa, đặt tên nhất quán và sao lưu dự phòng.',
  },
  {
    labelLines: ['Tìm kiếm và', 'chọn lọc thông tin'],
    value: 90,
    weekCode: '2.4',
    projectId: 'bai-2',
    description: 'Toán tử tìm kiếm nâng cao và sàng lọc theo khung CRAAP.',
  },
  {
    labelLines: ['Prompt', 'engineering'],
    value: 88,
    weekCode: '3.4',
    projectId: 'bai-3',
    description: 'Thiết kế câu lệnh 5 thành phần có bối cảnh và ràng buộc rõ ràng.',
  },
  {
    labelLines: ['Cộng tác trực tuyến'],
    value: 86,
    weekCode: '4.4',
    projectId: 'bai-4',
    description: 'Phân quyền tệp đám mây, Suggesting mode và email học thuật.',
  },
  {
    labelLines: ['Ứng dụng AI', 'tạo sinh'],
    value: 87,
    weekCode: '5.4',
    projectId: 'bai-5',
    description: 'Kết hợp AI với tư duy thiết kế 60–30–10 và biên tập chủ động.',
  },
  {
    labelLines: ['Liêm chính', 'học thuật'],
    value: 95,
    weekCode: '6.4',
    projectId: 'bai-6',
    description: 'Bảo mật 2FA, nhận diện phishing và trích dẫn minh bạch.',
  },
];

const ACADEMIC_BARS: {
  label: string;
  value: number;
  barClass: string;
  note: string;
}[] = [
  {
    label: 'Tư duy phản biện',
    value: 88,
    barClass: 'bg-[#2D7D6D] dark:bg-[#5BB8A2]',
    note: 'Đặt câu hỏi ngược lại với kết quả AI và kiểm tra giả định.',
  },
  {
    label: 'Biên tập và kiểm chứng thông tin',
    value: 90,
    barClass: 'bg-[#C6433A] dark:bg-[#E05C4F]',
    note: 'Đối chiếu văn bản pháp luật gốc trước khi đưa vào bài.',
  },
  {
    label: 'Liêm chính học thuật',
    value: 95,
    barClass: 'bg-[#3C8B69] dark:bg-[#66C296]',
    note: 'Ghi nguồn đầy đủ và minh bạch phạm vi hỗ trợ của công cụ số.',
  },
  {
    label: 'Trình bày và tổ chức nội dung',
    value: 87,
    barClass: 'bg-[#C98F24] dark:bg-[#EAB349]',
    note: 'Phân cấp chữ rõ ràng, giữ khoảng trắng và mạch kể liền lạc.',
  },
];

const TOOLS_USED: { name: string; projectId: string; weekCode: string }[] = [
  { name: 'File Explorer / Finder', projectId: 'bai-1', weekCode: '1.4' },
  { name: 'Nén ZIP & Sao lưu', projectId: 'bai-1', weekCode: '1.4' },
  { name: 'Google Drive', projectId: 'bai-1', weekCode: '1.4' },
  { name: 'Google Scholar', projectId: 'bai-2', weekCode: '2.4' },
  { name: 'Toán tử tìm kiếm', projectId: 'bai-2', weekCode: '2.4' },
  { name: 'Khung CRAAP', projectId: 'bai-2', weekCode: '2.4' },
  { name: 'Trích dẫn APA 7th', projectId: 'bai-2', weekCode: '2.4' },
  { name: 'ChatGPT', projectId: 'bai-3', weekCode: '3.4' },
  { name: 'Google Gemini', projectId: 'bai-3', weekCode: '3.4' },
  { name: 'Google Docs', projectId: 'bai-4', weekCode: '4.4' },
  { name: 'Google Sheets', projectId: 'bai-4', weekCode: '4.4' },
  { name: 'Google Slides', projectId: 'bai-4', weekCode: '4.4' },
  { name: 'Canva / Figma', projectId: 'bai-5', weekCode: '5.4' },
  { name: 'Xác thực 2FA', projectId: 'bai-6', weekCode: '6.4' },
];

/** Pure SVG 6-axis hexagonal radar chart synced with Light/Dark theme tokens */
const DigitalCompetencyRadar: React.FC<{
  onSelectProject: (projectId: string) => void;
}> = ({ onSelectProject }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const cx = 200;
  const cy = 175;
  const maxR = 104;
  const rings = [0.25, 0.5, 0.75, 1];
  const total = RADAR_AXES.length;

  const getPoint = (index: number, scale: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
    return {
      x: cx + Math.cos(angle) * maxR * scale,
      y: cy + Math.sin(angle) * maxR * scale,
    };
  };

  const polygonPoints = (scaleOrFn: number | ((i: number) => number)) =>
    RADAR_AXES.map((_, i) => {
      const s = typeof scaleOrFn === 'number' ? scaleOrFn : scaleOrFn(i);
      const pt = getPoint(i, s);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  const activeAxis = hoveredIdx !== null ? RADAR_AXES[hoveredIdx] : null;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 400 350"
        className="w-full max-w-[390px] h-auto overflow-visible"
        role="img"
        aria-label="Biểu đồ radar 6 nhóm năng lực số"
      >
        {/* Concentric hexagonal grid rings */}
        {rings.map((r) => (
          <polygon
            key={r}
            points={polygonPoints(r)}
            fill="none"
            className="stroke-[#CBD6CD] dark:stroke-[#2A434C]"
            strokeWidth={r === 1 ? '1.3' : '1'}
            strokeDasharray={r === 1 ? undefined : '3 3'}
          />
        ))}

        {/* Radial spokes */}
        {RADAR_AXES.map((_, i) => {
          const outer = getPoint(i, 1);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              className="stroke-[#CBD6CD] dark:stroke-[#2A434C]"
              strokeWidth="1"
            />
          );
        })}

        {/* Data area polygon */}
        <polygon
          points={polygonPoints((i) => RADAR_AXES[i].value / 100)}
          className="fill-[#2D7D6D]/22 stroke-[#2D7D6D] dark:fill-[#5BB8A2]/22 dark:stroke-[#5BB8A2] transition-all duration-300"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Interactive vertex dots */}
        {RADAR_AXES.map((axis, i) => {
          const pt = getPoint(i, axis.value / 100);
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={axis.weekCode}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => onSelectProject(axis.projectId)}
            >
              <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4.2}
                className="fill-[#C6433A] stroke-[#FAF8F2] dark:fill-[#EAB349] dark:stroke-[#14232B] transition-all duration-200"
                strokeWidth="1.8"
              />
            </g>
          );
        })}

        {/* Axis labels */}
        {RADAR_AXES.map((axis, i) => {
          const labelPt = getPoint(i, 1.25);
          let anchor: 'middle' | 'start' | 'end' = 'middle';
          let dx = 0;
          if (i === 1 || i === 2) {
            anchor = 'start';
            dx = 6;
          } else if (i === 4 || i === 5) {
            anchor = 'end';
            dx = -6;
          }
          const dyBase = i === 0 ? -4 : i === 3 ? 10 : 0;
          const isHovered = hoveredIdx === i;
          return (
            <text
              key={`lbl-${axis.weekCode}`}
              x={labelPt.x + dx}
              y={labelPt.y + dyBase}
              textAnchor={anchor}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => onSelectProject(axis.projectId)}
              className={`cursor-pointer text-[11px] font-medium transition-colors ${
                isHovered
                  ? 'fill-[#C6433A] dark:fill-[#EAB349]'
                  : 'fill-[#4E645D] dark:fill-[#9FB5AE]'
              }`}
            >
              {axis.labelLines.map((line, lineIdx) => (
                <tspan
                  key={lineIdx}
                  x={labelPt.x + dx}
                  dy={lineIdx === 0 ? '0' : '1.28em'}
                >
                  {line}
                </tspan>
              ))}
            </text>
          );
        })}
      </svg>

      {/* Quiet contextual readout on hover */}
      <div className="mt-1 min-h-[40px] w-full rounded-[6px] border border-dashed border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE]/75 dark:bg-[#1B2E36]/60 px-3.5 py-2 text-center text-xs text-[#4E645D] dark:text-[#9FB5AE] flex items-center justify-center">
        {activeAxis ? (
          <span>
            <strong className="text-[#20302B] dark:text-[#F2EFE6]">
              Bài {activeAxis.weekCode} · {activeAxis.value}%:
            </strong>{' '}
            {activeAxis.description}
          </span>
        ) : (
          <span>Di chuột hoặc bấm vào từng điểm trên biểu đồ để xem mức tự đánh giá theo tuần.</span>
        )}
      </div>
    </div>
  );
};

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  reflection,
  onSelectProject,
  onOpenReflection,
}) => {
  const [filter, setFilter] = useState<WeekFilter>('all');

  const filtered = projects.filter((p) => {
    if (filter === 'early') return p.week <= 3;
    if (filter === 'late') return p.week >= 4;
    return true;
  });

  const totalObjectives = projects.reduce((sum, p) => sum + p.objectives.length, 0);
  const totalSteps = projects.reduce((sum, p) => sum + p.steps.length, 0);

  const kpiStats = [
    { value: projects.length, label: 'Bài thực hành' },
    { value: TOOLS_USED.length, label: 'Công cụ số & AI' },
    { value: totalObjectives, label: 'Mục tiêu đạt được' },
    { value: totalSteps, label: 'Bước thực hiện' },
  ];

  const tabs: { key: WeekFilter; label: string }[] = [
    { key: 'all', label: 'Tất cả (6 bài)' },
    { key: 'early', label: 'Tuần 1 – 3' },
    { key: 'late', label: 'Tuần 4 – 6' },
  ];

  return (
    <div className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[980px] space-y-10">
      {/* Header matching the reference layout */}
      <header className="relative flex flex-wrap items-center justify-between gap-6 pb-7 border-b border-[#CBD6CD] dark:border-[#2A434C]">
        <div className="animate-ink-in min-w-0">
          <p className="text-xs font-semibold tracking-wide text-[#C6433A] dark:text-[#EAB349]">
            Tổng quan bài tập
          </p>
          <h1 className="mt-1.5 font-display italic font-semibold text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.08] text-[#20302B] dark:text-[#F2EFE6]">
            Kỹ năng phát triển qua các bài tập
          </h1>
          <p className="mt-2.5 text-sm leading-[1.7] text-[#4E645D] dark:text-[#9FB5AE] max-w-[58ch]">
            Tổng hợp số liệu thực hành, bản đồ năng lực số, công cụ đã sử dụng cùng chia sẻ trải nghiệm cá nhân qua 6 tuần học phần VNU1001.
          </p>
        </div>

        {/* Vibrant Adventure Time stickers & twinkling stars matching reference badge */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center gap-2 shrink-0 select-none"
        >
          <TwinkleStar color="#C593E8" className="w-4 h-4 mt-8" />
          <StickerBadge name="lady_crayon" className="w-16 h-16" tilt={-6} />
          <StickerBadge name="bmo_crayon" className="w-14 h-14" tilt={7} />
          <TwinkleStar color="#F7C948" className="w-5 h-5 -mt-8" />
        </div>
      </header>

      {/* Row 1: 4 KPI Stat Cards */}
      <ScrollReveal>
        <section
          aria-label="Số liệu tổng quan học phần"
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {kpiStats.map((stat, idx) => {
            const tintClasses = [
              'bg-[#FDF5F7]/90 dark:bg-[#1B2E36]/80 border-[#F38FB2]/45',
              'bg-[#F1F8F6]/90 dark:bg-[#1B2E36]/80 border-[#4CC6B5]/45',
              'bg-[#FEF9EC]/90 dark:bg-[#1B2E36]/80 border-[#F7C948]/50',
              'bg-[#F5F1FC]/90 dark:bg-[#1B2E36]/80 border-[#C593E8]/45',
            ];
            return (
              <div
                key={stat.label}
                className={`rounded-[12px] border px-4 py-6 text-center
                  shadow-[0_10px_24px_-20px_rgba(32,48,43,0.28)] ${tintClasses[idx % tintClasses.length]}`}
              >
                <p className="font-display italic font-semibold text-[clamp(2.2rem,3.6vw,2.75rem)] leading-none tabular-nums text-[#2D7D6D] dark:text-[#5BB8A2]">
                  {stat.value}
                </p>
                <p className="mt-2.5 text-xs sm:text-[13px] font-medium text-[#4E645D] dark:text-[#9FB5AE]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </section>
      </ScrollReveal>

      {/* Row 2: Radar Chart ("Năng lực số") + Progress Bars ("Năng lực học thuật và tư duy") */}
      <ScrollReveal>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            className="lg:col-span-6 rounded-[12px] border border-[#CBD6CD] dark:border-[#2A434C]
              bg-[#FAF8F2]/95 dark:bg-[#14232B]/85 p-6 flex flex-col justify-between
              shadow-[0_12px_28px_-22px_rgba(32,48,43,0.28)]"
          >
            <h2 className="font-display italic font-semibold text-[26px] leading-tight text-[#20302B] dark:text-[#F2EFE6] mb-3">
              Năng lực số
            </h2>
            <DigitalCompetencyRadar onSelectProject={onSelectProject} />
          </div>

          <div
            className="lg:col-span-6 rounded-[12px] border border-[#CBD6CD] dark:border-[#2A434C]
              bg-[#FAF8F2]/95 dark:bg-[#14232B]/85 p-6 flex flex-col
              shadow-[0_12px_28px_-22px_rgba(32,48,43,0.28)]"
          >
            <h2 className="font-display italic font-semibold text-[26px] leading-tight text-[#20302B] dark:text-[#F2EFE6] mb-6">
              Năng lực học thuật và tư duy
            </h2>

            <div className="space-y-6 flex-1 flex flex-col justify-center">
              {ACADEMIC_BARS.map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#20302B] dark:text-[#F2EFE6]">
                      {bar.label}
                    </span>
                    <span className="font-display italic text-[17px] font-semibold tabular-nums text-[#2D7D6D] dark:text-[#5BB8A2]">
                      {bar.value}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E3EAE3] dark:bg-[#233942] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${bar.barClass}`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-[#4E645D] dark:text-[#9FB5AE]">
                    {bar.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Row 3: Tools Used Matrix */}
      <ScrollReveal>
        <section
          className="rounded-[12px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C]
            bg-[#FAF8F2]/95 dark:bg-[#14232B]/85
            shadow-[0_12px_28px_-22px_rgba(32,48,43,0.28)]"
        >
          <div className="h-1 w-full sticker-rainbow-bar" aria-hidden="true" />
          <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="font-display italic font-semibold text-[26px] leading-tight text-[#20302B] dark:text-[#F2EFE6]">
              Công cụ đã sử dụng
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#4E645D] dark:text-[#9FB5AE]">
                Nhấn vào công cụ để mở bài thực hành tương ứng
              </span>
              <StickerBadge name="gunter" className="w-9 h-9 hidden sm:block" tilt={6} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {TOOLS_USED.map((tool) => (
              <button
                key={tool.name}
                type="button"
                onClick={() => onSelectProject(tool.projectId)}
                title={`Xem bài ${tool.weekCode}`}
                className="stamp-press px-4 py-2 rounded-full border border-[#CBD6CD] dark:border-[#2A434C]
                  bg-[#F1F5EE]/90 dark:bg-[#1B2E36]/80 text-[13px] font-medium
                  text-[#20302B] dark:text-[#F2EFE6]
                  hover:border-[#C6433A] dark:hover:border-[#EAB349]
                  hover:text-[#C6433A] dark:hover:text-[#EAB349]
                  transition-colors cursor-pointer"
              >
                {tool.name}
              </button>
            ))}
          </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Row 4: Required Personal Experience, Favorite Highlight & Challenges */}
      <ScrollReveal>
        <section className="space-y-5 pt-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2D7D6D] dark:text-[#5BB8A2]">
                Phản tư trong quá trình thực hiện
              </p>
              <h2 className="mt-1 font-display italic font-semibold text-[28px] leading-tight text-[#20302B] dark:text-[#F2EFE6]">
                Chia sẻ trải nghiệm cá nhân
              </h2>
            </div>
          </div>

          {/* Personal Experience Card */}
          <div
            className="rounded-[12px] border border-[#CBD6CD] dark:border-[#2A434C]
              bg-[#F1F5EE]/70 dark:bg-[#1B2E36]/65 p-6 sm:p-7 space-y-4"
          >
            {reflection.experienceParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-[14.5px] leading-[1.85] text-[#20302B]/90 dark:text-[#F2EFE6]/88"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Two-column Split: Favorite Highlight & Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Điểm tâm đắc */}
            <div
              className="md:col-span-5 rounded-[12px] border border-[#CBD6CD] dark:border-[#2A434C]
                border-l-4 border-l-[#C6433A] dark:border-l-[#E05C4F]
                bg-[#FAF8F2]/95 dark:bg-[#14232B]/85 p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#C6433A] dark:text-[#E05C4F]">
                  Điểm tâm đắc nhất
                </p>
                <h3 className="mt-2 font-display italic text-[23px] font-semibold leading-snug text-[#20302B] dark:text-[#F2EFE6]">
                  {reflection.favoriteHighlightTitle}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.8] text-[#4E645D] dark:text-[#9FB5AE]">
                  {reflection.favoriteHighlightBody}
                </p>
              </div>
            </div>

            {/* Thách thức gặp phải khi xây dựng Portfolio */}
            <div
              className="md:col-span-7 rounded-[12px] border border-[#CBD6CD] dark:border-[#2A434C]
                bg-[#FAF8F2]/95 dark:bg-[#14232B]/85 p-6"
            >
              <p className="text-xs font-semibold tracking-wide text-[#C98F24] dark:text-[#EAB349]">
                Thách thức khi xây dựng Portfolio
              </p>
              <div className="mt-4 divide-y divide-dashed divide-[#CBD6CD] dark:divide-[#2A434C]">
                {reflection.challenges.map((item, idx) => (
                  <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                    <h3 className="text-sm font-semibold text-[#20302B] dark:text-[#F2EFE6] flex items-baseline gap-2">
                      <span className="font-display italic text-[#C98F24] dark:text-[#EAB349] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{item.challenge}</span>
                    </h3>
                    <p className="text-[13px] leading-[1.7] text-[#4E645D] dark:text-[#9FB5AE] pl-6">
                      <strong className="text-[#20302B] dark:text-[#F2EFE6]">Cách vượt qua:</strong>{' '}
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Row 5: Browseable Gallery of the 6 Practice Cards (1.4 -> 6.4) */}
      <section className="pt-4 border-t border-[#CBD6CD] dark:border-[#2A434C]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2D7D6D] dark:text-[#5BB8A2]">
              Hành trình 6 chặng · Tệp 1.4 – 6.4
            </p>
            <h2 className="mt-1 font-display italic font-semibold text-[28px] leading-tight text-[#20302B] dark:text-[#F2EFE6]">
              Danh mục 6 bài thực hành
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc bài tập theo tuần"
            className="inline-flex items-center gap-1 p-1 bg-[#F1F5EE] dark:bg-[#1B2E36] border border-[#CBD6CD] dark:border-[#2A434C] rounded-[6px] self-start sm:self-auto shrink-0 no-print"
          >
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap rounded-[4px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#FAF8F2] dark:bg-[#14232B] text-[#C6433A] dark:text-[#EAB349] border border-[#CBD6CD] dark:border-[#2A434C]'
                      : 'text-[#4E645D] dark:text-[#9FB5AE] hover:text-[#20302B] dark:hover:text-[#F2EFE6] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 45}>
              <article
                onClick={() => onSelectProject(project.id)}
                className="editorial-card group h-full rounded-[10px] border border-[#CBD6CD] dark:border-[#2A434C]
                  bg-[#F1F5EE]/75 dark:bg-[#1B2E36]/65 overflow-hidden flex flex-col cursor-pointer
                  hover:border-[#C6433A]/55 dark:hover:border-[#EAB349]/60 transition-colors"
              >
                <div className="aspect-[9/16] w-full editorial-frame border-b border-[#CBD6CD] dark:border-[#2A434C] bg-[#FAF8F2] dark:bg-[#14232B]">
                  {project.hasCustomSvgPlate ? (
                    <WeekSixPlate />
                  ) : (
                    <SafeImage
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover object-center editorial-frame-media"
                    />
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#4E645D] dark:text-[#9FB5AE] flex items-center gap-2">
                      <span className="font-semibold tabular-nums text-[#2D7D6D] dark:text-[#5BB8A2]">
                        Tuần {project.week} · Tệp {project.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.shortCategory}</span>
                    </div>

                    <h3 className="mt-2 font-display italic text-[21px] font-semibold leading-snug text-[#20302B] dark:text-[#F2EFE6] group-hover:text-[#C6433A] dark:group-hover:text-[#EAB349] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-[13px] leading-[1.65] text-[#4E645D] dark:text-[#9FB5AE] line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-dashed border-[#CBD6CD] dark:border-[#2A434C]">
                    <span className="brush-link inline-flex items-center gap-1.5 text-xs font-medium text-[#C6433A] dark:text-[#EAB349]">
                      <span>Xem chi tiết bài {project.code}</span>
                      <ArrowRight className="w-3.5 h-3.5 inline ml-1 -mt-0.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
