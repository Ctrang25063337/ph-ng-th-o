import React from 'react';
import { BookOpen } from 'lucide-react';
import { PageRoute, ProfileData, ProjectItem } from '../types';
import { SafeImage } from './RichText';
import { TwinkleStar } from './StickerBadge';

interface SidebarProps {
  profile: ProfileData;
  projects: ProjectItem[];
  currentRoute: PageRoute;
  activeProjectId: string | null;
  onNavigate: (route: PageRoute, projectId?: string) => void;
  onOpenProfileEdit: () => void;
}

/**
 * Permanently visible, sticky left Mục lục sidebar across ALL inner pages
 * (Lời mở đầu, Tổng quan, Bài 01–06, Lời kết) — never collapses into a toggle button.
 */
export const Sidebar: React.FC<SidebarProps> = ({
  profile,
  projects,
  currentRoute,
  activeProjectId,
  onNavigate,
  onOpenProfileEdit,
}) => {
  return (
    <aside
      aria-label="Mục lục Portfolio"
      className="w-full sm:w-[248px] md:w-[272px] lg:w-[292px] xl:w-[308px] shrink-0
        sm:sticky sm:top-16 sm:max-h-[calc(100vh-4rem)] sm:overflow-y-auto
        px-4 lg:px-5 py-4 flex flex-col gap-3.5 no-print"
    >
      {/* Top sidebar title */}
      <div className="text-center pb-2.5 border-b border-dashed border-[#CBD6CD] dark:border-[#2A434C]">
        <button type="button" onClick={() => onNavigate('cover')} className="cursor-pointer group">
          <span className="block text-[10.5px] tracking-[0.14em] uppercase text-[#4E645D] dark:text-[#9FB5AE]">
            Digital Portfolio
          </span>
          <span className="mt-0.5 block font-display italic text-[20px] lg:text-[22px] font-semibold leading-tight text-[#20302B] dark:text-[#F2EFE6] group-hover:text-[#C6433A] dark:group-hover:text-[#EAB349] transition-colors">
            Bài tập dự án cá nhân
          </span>
        </button>
        <div className="mt-2 mx-auto w-24 h-1 rounded-full sticker-rainbow-bar opacity-85" aria-hidden="true" />
      </div>

      {/* Compact Student Profile Card (fits comfortably so full Mục lục stays visible without scrolling) */}
      <div className="rounded-[10px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#FAF8F2]/92 dark:bg-[#14232B]/84 p-3">
        <div className="flex items-center gap-3">
          <div className="w-[62px] h-[62px] shrink-0 rounded-[10px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] bg-[#F1F5EE] dark:bg-[#1B2E36]">
            <SafeImage
              src={profile.portraitUrl}
              alt={`Chân dung ${profile.name}`}
              className="w-full h-full object-cover object-top scale-[1.06]"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-[#4E645D] dark:text-[#9FB5AE] uppercase tracking-wide">
              Sinh viên
            </p>
            <h2 className="font-display italic text-[19px] font-semibold text-[#20302B] dark:text-[#F2EFE6] leading-tight truncate">
              {profile.name}
            </h2>
            <p className="mt-0.5 text-[11px] tabular-nums font-medium text-[#2D7D6D] dark:text-[#5BB8A2]">
              MSSV {profile.studentId}
            </p>
          </div>
        </div>

        <div className="mt-2.5 pt-2 border-t border-[#CBD6CD] dark:border-[#2A434C] space-y-0.5 text-[11px] leading-snug text-[#4E645D] dark:text-[#9FB5AE]">
          <p className="truncate" title={profile.major}>
            <strong className="text-[#20302B] dark:text-[#F2EFE6]">Ngành:</strong> {profile.major}
          </p>
          <p className="truncate" title={profile.universityShort}>
            <strong className="text-[#20302B] dark:text-[#F2EFE6]">Đơn vị:</strong>{' '}
            {profile.universityShort}
          </p>
          <p>
            <strong className="text-[#20302B] dark:text-[#F2EFE6]">HP:</strong>{' '}
            <span className="tabular-nums">{profile.courseCode}</span>
            <span className="mx-1.5 opacity-50">·</span>
            <strong className="text-[#20302B] dark:text-[#F2EFE6]">Lớp:</strong>{' '}
            <span className="tabular-nums">{profile.classCode}</span>
          </p>
        </div>
      </div>

      {/* Mục lục — always open, fixed on left, winding zig-zag dashed trail */}
      <nav aria-label="Mục lục trang" className="space-y-1.5">
        <div className="flex items-center justify-center gap-2 text-[#2D7D6D] dark:text-[#5BB8A2] font-display italic text-[15px] font-medium pb-0.5">
          <TwinkleStar color="#F38FB2" className="w-3.5 h-3.5" />
          <span>Mục lục</span>
          <TwinkleStar color="#F7C948" className="w-3.5 h-3.5" />
        </div>

        {/* Lời mở đầu */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`w-full text-left px-3.5 py-1.5 rounded-[8px] font-display italic text-[18px] font-semibold
            transition-colors cursor-pointer border ${
              currentRoute === 'home'
                ? 'bg-[#FAF8F2] dark:bg-[#14232B] text-[#C6433A] dark:text-[#EAB349] border-[#CBD6CD] dark:border-[#2A434C] shadow-sm'
                : 'bg-transparent text-[#20302B] dark:text-[#F2EFE6] border-transparent hover:bg-[#FAF8F2]/65 dark:hover:bg-[#14232B]/45'
            }`}
        >
          Lời mở đầu
        </button>

        {/* Bài tập section with permanently expanded zig-zag trail */}
        <div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className={`w-full text-left px-3.5 py-0.5 font-display italic text-[18.5px] font-semibold transition-colors cursor-pointer ${
              currentRoute === 'projects'
                ? 'text-[#C6433A] dark:text-[#EAB349]'
                : 'text-[#20302B] dark:text-[#F2EFE6] hover:text-[#C6433A] dark:hover:text-[#EAB349]'
            }`}
          >
            Bài tập
          </button>

          <div className="relative mt-1 pl-[40px] pr-0.5">
            {/* Dashed zig-zag connecting path centered across 6 equal-height rows (40px each = 240px) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 38 240"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-0 w-[38px] h-[240px]"
            >
              <path
                d="M 10 20 L 27 60 L 10 100 L 27 140 L 10 180 L 27 220"
                fill="none"
                stroke="#C98F24"
                strokeOpacity="0.6"
                strokeWidth="1.4"
                strokeDasharray="3.5 3.5"
                className="dark:stroke-[#EAB349]"
              />
            </svg>

            <ul>
              {projects.map((p, idx) => {
                const active = currentRoute === 'project-detail' && activeProjectId === p.id;
                const isRightNode = idx % 2 === 1;
                const nodeColors = [
                  'bg-[#F38FB2] ring-[#F38FB2]/45', // 01 Pink
                  'bg-[#F7C948] ring-[#F7C948]/45', // 02 Sunny Yellow
                  'bg-[#4CC6B5] ring-[#4CC6B5]/45', // 03 BMO Mint
                  'bg-[#6DC2E8] ring-[#6DC2E8]/45', // 04 Finn Sky Blue
                  'bg-[#C593E8] ring-[#C593E8]/45', // 05 LSP Lavender
                  'bg-[#FF8A65] ring-[#FF8A65]/45', // 06 Warm Coral
                ];
                const colorClass = nodeColors[idx % nodeColors.length];
                return (
                  <li key={p.id} className="relative flex items-center h-[40px]">
                    <span
                      aria-hidden="true"
                      className={`absolute -translate-x-1/2 top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full border-2 border-[#FAF8F2] dark:border-[#14232B] shadow-sm transition-all duration-300 ${
                        isRightNode ? '-left-[13px]' : '-left-[30px]'
                      } ${colorClass} ${active ? 'ring-[3px] scale-125' : 'hover:scale-110'}`}
                    />

                    <button
                      type="button"
                      onClick={() => onNavigate('project-detail', p.id)}
                      className={`w-full text-left flex items-start gap-2 py-0.5 rounded-[5px] cursor-pointer transition-colors ${
                        active
                          ? 'text-[#C6433A] dark:text-[#EAB349] font-semibold'
                          : 'text-[#20302B]/85 dark:text-[#F2EFE6]/82 hover:text-[#C6433A] dark:hover:text-[#EAB349]'
                      }`}
                    >
                      <span
                        className={`tabular-nums font-display italic text-[12px] pt-[2px] shrink-0 ${
                          active
                            ? 'text-[#C6433A] dark:text-[#EAB349]'
                            : 'text-[#2D7D6D] dark:text-[#5BB8A2]'
                        }`}
                      >
                        0{p.week}
                      </span>
                      <span className="font-display italic text-[13.5px] leading-[1.2] line-clamp-2">
                        {p.shortNavTitle}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className={`mt-1 w-full text-left pl-[40px] pr-2 py-1 rounded-[6px] font-display italic text-[15px] cursor-pointer transition-colors ${
              currentRoute === 'projects'
                ? 'text-[#C6433A] dark:text-[#EAB349] font-semibold bg-[#FAF8F2]/80 dark:bg-[#14232B]/70'
                : 'text-[#4E645D] dark:text-[#9FB5AE] hover:text-[#C6433A] dark:hover:text-[#EAB349]'
            }`}
          >
            Tổng quan
          </button>
        </div>

        {/* Lời kết */}
        <div className="pt-1 border-t border-dashed border-[#CBD6CD] dark:border-[#2A434C]">
          <button
            type="button"
            onClick={() => onNavigate('reflection')}
            className={`w-full text-left px-3.5 py-1.5 rounded-[8px] font-display italic text-[18px] font-semibold
              transition-colors cursor-pointer border ${
                currentRoute === 'reflection'
                  ? 'bg-[#FAF8F2] dark:bg-[#14232B] text-[#C6433A] dark:text-[#EAB349] border-[#CBD6CD] dark:border-[#2A434C] shadow-sm'
                  : 'bg-transparent text-[#20302B] dark:text-[#F2EFE6] border-transparent hover:bg-[#FAF8F2]/65 dark:hover:bg-[#14232B]/45'
              }`}
          >
            Lời kết
          </button>
        </div>

        {/* Back to Cover */}
        <button
          type="button"
          onClick={() => onNavigate('cover')}
          className="w-full flex items-center justify-center gap-1.5 pt-1 text-[10.5px] text-[#4E645D] dark:text-[#9FB5AE]
            hover:text-[#C6433A] dark:hover:text-[#EAB349] transition-colors cursor-pointer"
        >
          <BookOpen className="w-3 h-3" />
          <span>Gấp lại bìa Portfolio</span>
        </button>
      </nav>
    </aside>
  );
};
