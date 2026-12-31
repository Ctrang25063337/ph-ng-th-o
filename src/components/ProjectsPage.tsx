import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ACADEMIC_BARS,
  PORTFOLIO_COUNTS,
  RADAR_METRICS,
  TOOLS_USED,
} from '../data/defaultData';
import { ProjectItem } from '../types';
import { ProjectArtPlate } from './EditorialArt';

interface ProjectsPageProps {
  projects: ProjectItem[];
  onSelectProject: (projectId: string) => void;
  onOpenReflection: () => void;
}

type WeekFilter = 'all' | 'early' | 'late';

/** Pure SVG 6-axis hexagonal radar chart matching Screenshot 4 */
const DigitalCompetencyRadar: React.FC<{
  onSelectProject: (projectId: string) => void;
}> = ({ onSelectProject }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const cx = 200;
  const cy = 168;
  const maxR = 96;
  const rings = [0.25, 0.5, 0.75, 1];
  const total = RADAR_METRICS.length;

  const getPoint = (index: number, scale: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
    return {
      x: cx + Math.cos(angle) * maxR * scale,
      y: cy + Math.sin(angle) * maxR * scale,
    };
  };

  const polygonPoints = (scaleOrFn: number | ((i: number) => number)) =>
    RADAR_METRICS.map((_, i) => {
      const s = typeof scaleOrFn === 'number' ? scaleOrFn : scaleOrFn(i);
      const pt = getPoint(i, s);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  const activeMetric = hoveredIdx !== null ? RADAR_METRICS[hoveredIdx] : null;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 400 336"
        className="w-full max-w-[400px] h-auto overflow-visible"
        role="img"
        aria-label="Biểu đồ radar 6 nhóm năng lực số"
      >
        {/* Hexagonal grid rings */}
        {rings.map((r) => (
          <polygon
            key={r}
            points={polygonPoints(r)}
            fill="none"
            className="stroke-[#EFC2D7] dark:stroke-[#5C3662]"
            strokeWidth={r === 1 ? '1.3' : '1'}
          />
        ))}

        {/* Spokes */}
        {RADAR_METRICS.map((_, i) => {
          const outer = getPoint(i, 1);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              className="stroke-[#EFC2D7] dark:stroke-[#5C3662]"
              strokeWidth="1"
            />
          );
        })}

        {/* Rose data polygon */}
        <polygon
          points={polygonPoints((i) => RADAR_METRICS[i].value / 100)}
          className="fill-[#E573A5]/24 stroke-[#D15089] dark:fill-[#F289B5]/24 dark:stroke-[#F7A8C9] transition-all duration-300"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Golden-rose vertex dots */}
        {RADAR_METRICS.map((axis, i) => {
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
                className="fill-[#E3A33F] stroke-white dark:fill-[#F2C46D] dark:stroke-[#271731] transition-all duration-200"
                strokeWidth="1.6"
              />
            </g>
          );
        })}

        {/* Axis labels */}
        {RADAR_METRICS.map((axis, i) => {
          const labelPt = getPoint(i, 1.24);
          let anchor: 'middle' | 'start' | 'end' = 'middle';
          let dx = 0;
          if (i === 1 || i === 2) {
            anchor = 'start';
            dx = 6;
          } else if (i === 4 || i === 5) {
            anchor = 'end';
            dx = -6;
          }
          const dyBase = i === 0 ? -4 : i === 3 ? 12 : 2;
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
                  ? 'fill-[#8E2E5C] dark:fill-[#F6C86E]'
                  : 'fill-[#7A4C63] dark:fill-[#DFBDD0]'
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

      {/* Quiet contextual readout */}
      <div className="mt-2 min-h-[42px] w-full rounded-[10px] border border-dashed border-[#EBC0D5] dark:border-[#5C3662] bg-[#FFF2F8]/80 dark:bg-[#22122B]/70 px-3.5 py-2 text-center text-xs text-[#7E5369] dark:text-[#DFBDD0] flex items-center justify-center">
        {activeMetric ? (
          <span>
            <strong className="text-[#8E2E5C] dark:text-[#FFE0EE]">
              Bài {activeMetric.weekCode} · {activeMetric.value}%:
            </strong>{' '}
            {activeMetric.description}
          </span>
        ) : (
          <span>Di chuột hoặc nhấn vào từng điểm trên biểu đồ để mở bài thực hành tương ứng.</span>
        )}
      </div>
    </div>
  );
};

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  onSelectProject,
  onOpenReflection,
}) => {
  const [filter, setFilter] = useState<WeekFilter>('all');

  const filtered = projects.filter((p) => {
    if (filter === 'early') return p.week <= 3;
    if (filter === 'late') return p.week >= 4;
    return true;
  });

  const kpiStats = [
    { value: projects.length, label: 'Bài thực hành' },
    { value: TOOLS_USED.length, label: 'Công cụ số & AI' },
    { value: PORTFOLIO_COUNTS.academicSources, label: 'Nguồn học thuật' },
    { value: PORTFOLIO_COUNTS.promptExperiments, label: 'Prompt thử nghiệm' },
  ];

  const tabs: { key: WeekFilter; label: string }[] = [
    { key: 'all', label: 'Tất cả (6 bài)' },
    { key: 'early', label: 'Bài 01 – 03' },
    { key: 'late', label: 'Bài 04 – 06' },
  ];

  return (
    <div className="px-6 sm:px-10 md:px-12 py-10 md:py-12 max-w-[1000px] space-y-8 animate-fade-up">
      {/* Header matching Screenshot 4 */}
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#D9588F] dark:text-[#F6B2CF]">
            Tổng quan bài tập
          </p>
          <h1 className="mt-2 font-display italic font-bold text-[clamp(2.2rem,4.3vw,3.3rem)] leading-[1.08] text-[#8E2E5C] dark:text-[#FFE0EE] text-balance">
            Kỹ năng phát triển qua các bài tập
          </h1>
        </div>

        <div
          aria-hidden="true"
          className="hidden sm:flex floating-orb-badge animate-orb-float w-[92px] h-[92px] rounded-full shrink-0
            items-center justify-center text-center p-2.5 select-none"
        >
          <span className="text-[12.5px] font-semibold leading-tight text-white">
            Bài tập
            <br />
            &amp; kỹ năng
          </span>
        </div>
      </header>

      {/* Row 1: 4 KPI Stat Cards */}
      <section
        aria-label="Số liệu tổng quan học phần"
        className="grid grid-cols-2 md:grid-cols-4 print:grid-cols-4 gap-4"
      >
        {kpiStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[16px] border border-[#F2C3D8] dark:border-[#59345F]
              bg-[#FFF3F8]/88 dark:bg-[#321D3E]/84 px-4 py-6 text-center
              shadow-[0_10px_24px_-20px_rgba(168,52,106,0.28)]"
          >
            <p className="font-display italic font-semibold text-[clamp(2.3rem,3.6vw,2.9rem)] leading-none tabular-nums text-[#C8437E] dark:text-[#FFB3D3]">
              {stat.value}
            </p>
            <p className="mt-2.5 text-[13px] font-medium text-[#7E5369] dark:text-[#DFBDD0]">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Row 2: Radar Chart + Progress Bars */}
      <section className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-5 items-stretch">
        <div
          className="lg:col-span-6 print:col-span-6 rounded-[18px] border border-[#F0C5DA] dark:border-[#59345F]
            bg-white/85 dark:bg-[#321D3E]/84 p-6 flex flex-col justify-between
            shadow-[0_12px_28px_-22px_rgba(168,52,106,0.26)]"
        >
          <h2 className="font-display italic font-semibold text-[28px] leading-tight text-[#8E2E5C] dark:text-[#FFE0EE] mb-2">
            Năng lực số
          </h2>
          <DigitalCompetencyRadar onSelectProject={onSelectProject} />
        </div>

        <div
          className="lg:col-span-6 print:col-span-6 rounded-[18px] border border-[#F0C5DA] dark:border-[#59345F]
            bg-white/85 dark:bg-[#321D3E]/84 p-6 flex flex-col
            shadow-[0_12px_28px_-22px_rgba(168,52,106,0.26)]"
        >
          <h2 className="font-display italic font-semibold text-[28px] leading-tight text-[#8E2E5C] dark:text-[#FFE0EE] mb-6">
            Năng lực học thuật và tư duy
          </h2>

          <div className="space-y-6 flex-1 flex flex-col justify-center">
            {ACADEMIC_BARS.map((bar) => (
              <div key={bar.label} className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[14.5px] font-medium text-[#4B2A3B] dark:text-[#FAEBF2]">
                    {bar.label}
                  </span>
                  <span className="font-display italic text-[18px] font-semibold tabular-nums text-[#C8437E] dark:text-[#FFB3D3]">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#F9E3EE] dark:bg-[#45264E] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${bar.barClass}`}
                    style={{ width: `${bar.value}%` }}
                  />
                </div>
                <p className="text-[11.5px] leading-relaxed text-[#7E5369] dark:text-[#CFA6BC]">
                  {bar.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Row 3: Công cụ đã sử dụng */}
      <section
        className="rounded-[18px] border border-[#F0C5DA] dark:border-[#59345F]
          bg-white/85 dark:bg-[#321D3E]/84 p-6
          shadow-[0_12px_28px_-22px_rgba(168,52,106,0.26)]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display italic font-semibold text-[28px] leading-tight text-[#8E2E5C] dark:text-[#FFE0EE]">
            Công cụ đã sử dụng
          </h2>
          <span className="text-xs text-[#7E5369] dark:text-[#CFA6BC]">
            Nhấn vào công cụ để xem bài thực hành liên quan
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {TOOLS_USED.map((tool) => (
            <button
              key={tool.name}
              type="button"
              onClick={() => onSelectProject(tool.projectId)}
              title={`Mở bài ${tool.weekCode}`}
              className="soft-press px-4.5 py-2 rounded-full border border-[#F0C5DA] dark:border-[#5E3865]
                bg-[#FFF3F8] dark:bg-[#3C234A] text-[13.5px] font-medium
                text-[#6B2B4B] dark:text-[#F8E2EE]
                hover:border-[#D9588F] hover:bg-[#FFE3F0] hover:text-[#8E2E5C]
                dark:hover:border-[#F289B5] dark:hover:text-white
                cursor-pointer whitespace-nowrap"
            >
              {tool.name}
            </button>
          ))}
        </div>
      </section>

      {/* Row 4: Browseable gallery of 6 exercises */}
      <section className="pt-4 border-t border-[#F0C2D7] dark:border-[#54325C]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#D9588F] dark:text-[#F6B2CF]">
              Chi tiết từng chặng · 01 – 06
            </p>
            <h2 className="mt-1 font-display italic font-semibold text-[28px] leading-tight text-[#8E2E5C] dark:text-[#FFE0EE]">
              Danh mục 6 bài thực hành
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc bài tập"
            className="inline-flex items-center gap-1 p-1 bg-[#FFEAF3] dark:bg-[#2E1A39] border border-[#F0C5DA] dark:border-[#59345F] rounded-[10px] self-start sm:self-auto no-print"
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
                  className={`px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap rounded-[8px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-white dark:bg-[#492857] text-[#8E2E5C] dark:text-white shadow-xs'
                      : 'text-[#7E5369] dark:text-[#DFBDD0] hover:text-[#8E2E5C] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="group rounded-[16px] border border-[#F0C5DA] dark:border-[#59345F]
                bg-white/85 dark:bg-[#321D3E]/84 overflow-hidden flex flex-col cursor-pointer
                hover:border-[#D9588F] dark:hover:border-[#F289B5]
                hover:shadow-[0_16px_34px_-22px_rgba(186,56,118,0.42)] transition-all"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#F7D7E5] dark:border-[#54325C]">
                <ProjectArtPlate artKey={project.artKey} code={project.code} />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-xs text-[#7E5369] dark:text-[#CFA6BC] flex items-center gap-2">
                    <span className="font-semibold tabular-nums text-[#C8437E] dark:text-[#FFB3D3]">
                      Bài {project.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.shortCategory}</span>
                  </div>

                  <h3 className="mt-2 font-display italic text-[22px] font-semibold leading-snug text-[#7A254F] dark:text-[#FFE8F2] group-hover:text-[#D9588F] dark:group-hover:text-[#F6C86E] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-[1.68] text-[#6B4055] dark:text-[#DFBDD0] line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-dashed border-[#EFC2D7] dark:border-[#5C3662]">
                  <span className="iris-link gap-1.5 text-xs font-semibold text-[#C8437E] dark:text-[#F6B2CF]">
                    <span>Xem chi tiết bài {project.code}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA to Reflection page */}
      <div className="pt-6 border-t border-dashed border-[#F0C5DA] dark:border-[#59345F] flex justify-end no-print">
        <button
          type="button"
          onClick={onOpenReflection}
          className="cover-cta-btn soft-press h-[42px] px-7 rounded-[12px]
            inline-flex items-center justify-center gap-2
            text-[14px] font-semibold tracking-wide text-white cursor-pointer"
        >
          <span>Lời kết</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
