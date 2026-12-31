import React from 'react';
import { Pencil, X } from 'lucide-react';
import { PageRoute, ProfileData, ProjectItem } from '../types';
import { PortraitPlaceholder, TwinkleStar } from './EditorialArt';

interface SidebarProps {
  profile: ProfileData;
  projects: ProjectItem[];
  currentRoute: PageRoute;
  activeProjectId: string | null;
  onNavigate: (route: PageRoute, projectId?: string) => void;
  onOpenProfileEdit: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  profile,
  projects,
  currentRoute,
  activeProjectId,
  onNavigate,
  onOpenProfileEdit,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const handleNav = (route: PageRoute, projectId?: string) => {
    onNavigate(route, projectId);
    onCloseMobile?.();
  };

  const sidebarContent = (
    <div className="px-5 py-6 flex flex-col gap-5">
      {/* Top sidebar title */}
      <div className="relative text-center pb-4 border-b border-dashed border-[#EAB6CE] dark:border-[#5D3661]">
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng mục lục"
            className="lg:hidden absolute right-0 top-0 w-8 h-8 flex items-center justify-center rounded-lg
              text-[#8E2E5C] dark:text-[#FFD4E7] hover:bg-white/60 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => handleNav('cover')}
          className="cursor-pointer group"
        >
          <span className="block text-[11px] font-medium tracking-[0.08em] text-[#A25B7E] dark:text-[#DFB4CA]">
            Digital Portfolio
          </span>
          <span className="mt-0.5 block font-display italic text-[24px] font-semibold leading-tight text-[#842955] dark:text-[#FFF0F6] group-hover:text-[#D9588F] dark:group-hover:text-[#F6C86E] transition-colors">
            Bài tập dự án cá nhân
          </span>
        </button>
      </div>

      {/* Student Profile Card */}
      <div className="group relative rounded-[18px] border border-[#F2C3D8] dark:border-[#57345E] bg-[#FFF8FB]/78 dark:bg-[#2F1A38]/82 p-4 shadow-[0_12px_26px_-18px_rgba(168,52,106,0.3)]">
        <button
          type="button"
          onClick={onOpenProfileEdit}
          aria-label="Chỉnh sửa thông tin cá nhân"
          title="Chỉnh sửa thông tin & ảnh chân dung"
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full
            border border-[#F0BDD4] dark:border-[#633A6A] bg-white/90 dark:bg-[#3A2144]
            text-[#A34F78] dark:text-[#F2C2D8] hover:text-[#8E2E5C] dark:hover:text-white
            hover:border-[#D9588F] opacity-80 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>

        {/* Portrait frame */}
        <button
          type="button"
          onClick={onOpenProfileEdit}
          title="Nhấn để thay ảnh chân dung"
          className="mx-auto block w-[132px] h-[160px] rounded-[14px] overflow-hidden border-2 border-white dark:border-[#5B3662] shadow-[0_10px_22px_-12px_rgba(168,52,106,0.45)] cursor-pointer hover:scale-[1.015] transition-transform"
        >
          {profile.portraitUrl ? (
            <img
              src={profile.portraitUrl}
              alt={`Chân dung ${profile.name}`}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <PortraitPlaceholder
              initials={profile.sealChar || 'PT'}
              name={profile.name}
            />
          )}
        </button>

        <div className="mt-3.5 text-center">
          <p className="text-[11px] font-medium text-[#A46082] dark:text-[#DAB0C6]">
            Sinh viên
          </p>
          <h2 className="mt-0.5 font-display italic text-[22px] font-semibold leading-tight text-[#7D2650] dark:text-[#FFF0F6]">
            {profile.name}
          </h2>
          <p className="mt-1 text-xs tabular-nums font-medium text-[#A04F76] dark:text-[#E8BDD2]">
            MSV {profile.studentId}
          </p>
        </div>

        <dl className="mt-3.5 pt-3 border-t border-[#F4D2E2] dark:border-[#52305A] space-y-1 text-[12px] leading-relaxed text-[#5C3348] dark:text-[#EAD2DF]">
          <div className="flex gap-1.5">
            <dt className="font-semibold shrink-0 text-[#4B2337] dark:text-[#FFF1F7]">
              Chuyên ngành:
            </dt>
            <dd className="truncate">{profile.major}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold shrink-0 text-[#4B2337] dark:text-[#FFF1F7]">
              Đơn vị:
            </dt>
            <dd className="truncate" title={profile.universityShort}>
              {profile.universityShort}
            </dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold shrink-0 text-[#4B2337] dark:text-[#FFF1F7]">
              Học phần:
            </dt>
            <dd className="tabular-nums">{profile.courseCode}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold shrink-0 text-[#4B2337] dark:text-[#FFF1F7]">
              Mã lớp:
            </dt>
            <dd className="tabular-nums">{profile.classCode}</dd>
          </div>
        </dl>
      </div>

      {/* Mục lục Navigation */}
      <nav aria-label="Mục lục Portfolio" className="space-y-2 pb-4">
        <div className="flex items-center justify-center gap-2.5 text-[#9B3B6B] dark:text-[#F8C4DB] font-display italic text-[19px] font-medium pb-1">
          <TwinkleStar className="w-3.5 h-3.5 text-[#DF9F3E] dark:text-[#F6C86E]" />
          <span>Mục lục</span>
          <TwinkleStar className="w-3.5 h-3.5 text-[#DF9F3E] dark:text-[#F6C86E]" />
        </div>

        {/* Lời mở đầu */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className={`w-full text-left px-4 py-2 rounded-[12px] font-display italic text-[22px] font-bold leading-snug
            transition-all cursor-pointer border ${
              currentRoute === 'home'
                ? 'bg-[#FFF9FC]/96 dark:bg-[#3A2044] text-[#8E2E5C] dark:text-[#FFE4F0] border-[#EAB6CE] dark:border-[#7B477F] shadow-[0_6px_16px_-12px_rgba(180,58,112,0.42)]'
                : 'bg-transparent text-[#852C57] dark:text-[#F0D3E1] border-transparent hover:bg-white/55 dark:hover:bg-white/5'
            }`}
        >
          Lời mở đầu
        </button>

        {/* Bài tập + golden-rose dashed zig-zag path */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => handleNav('projects')}
            className={`w-full text-left px-4 py-1 font-display italic text-[22px] font-bold transition-colors cursor-pointer ${
              currentRoute === 'projects'
                ? 'text-[#8E2E5C] dark:text-[#FFE4F0]'
                : 'text-[#8D3460] dark:text-[#F0D3E1] hover:text-[#D9588F] dark:hover:text-[#F6C86E]'
            }`}
          >
            Bài tập
          </button>

          <div className="relative mt-1.5 pl-[50px] pr-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 46 276"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-1 top-0 w-[46px] h-[276px]"
            >
              <path
                d="M 12 23 L 31 69 L 15 115 L 30 161 L 13 207 L 28 253"
                fill="none"
                stroke="#DE94B7"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                className="dark:stroke-[#9A5B8E]"
              />
            </svg>

            <ul>
              {projects.map((p, idx) => {
                const active =
                  currentRoute === 'project-detail' && activeProjectId === p.id;
                const nodeLeftPx = [16, 35, 19, 34, 17, 32][idx % 6];
                return (
                  <li key={p.id} className="relative flex items-center h-[46px]">
                    <span
                      aria-hidden="true"
                      style={{ left: `${nodeLeftPx - 50}px` }}
                      className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full
                        border-2 border-white dark:border-[#2C1635] transition-all duration-300 ${
                          active
                            ? 'bg-[#E15B94] ring-4 ring-[#F7A8C9]/55 scale-125'
                            : 'bg-[#E9B5CD] dark:bg-[#7A4474]'
                        }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleNav('project-detail', p.id)}
                      className={`w-full text-left flex items-start gap-2.5 py-0.5 rounded-lg cursor-pointer transition-colors ${
                        active
                          ? 'text-[#7D224E] dark:text-[#FFFFFF] font-semibold'
                          : 'text-[#5C3147] dark:text-[#E9CFDC] hover:text-[#B83B73] dark:hover:text-[#F6C86E]'
                      }`}
                    >
                      <span
                        className={`tabular-nums font-display italic text-[14px] pt-[1px] shrink-0 ${
                          active
                            ? 'text-[#D64C87] dark:text-[#F6C86E] font-semibold'
                            : 'text-[#B46489] dark:text-[#DDA3BF]'
                        }`}
                      >
                        0{p.week}
                      </span>
                      <span className="font-display italic text-[15.5px] leading-[1.22] line-clamp-2">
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
            onClick={() => handleNav('projects')}
            className={`mt-1.5 w-full text-left pl-[50px] pr-3 py-1.5 rounded-[10px] font-display italic text-[17.5px] cursor-pointer transition-colors ${
              currentRoute === 'projects'
                ? 'bg-[#FFF9FC]/92 dark:bg-[#3A2044] text-[#8E2E5C] dark:text-[#FFE4F0] font-semibold border border-[#EAB6CE] dark:border-[#7B477F]'
                : 'text-[#7E375B] dark:text-[#E4C2D3] hover:text-[#8E2E5C] dark:hover:text-white border border-transparent'
            }`}
          >
            Tổng quan
          </button>
        </div>

        {/* Lời kết */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => handleNav('reflection')}
            className={`w-full text-left px-4 py-2 rounded-[12px] font-display italic text-[22px] font-bold leading-snug
              transition-all cursor-pointer border ${
                currentRoute === 'reflection'
                  ? 'bg-[#FFF9FC]/96 dark:bg-[#3A2044] text-[#8E2E5C] dark:text-[#FFE4F0] border-[#EAB6CE] dark:border-[#7B477F] shadow-[0_6px_16px_-12px_rgba(180,58,112,0.42)]'
                  : 'bg-transparent text-[#852C57] dark:text-[#F0D3E1] border-transparent hover:bg-white/55 dark:hover:bg-white/5'
              }`}
          >
            Lời kết
          </button>
        </div>
      </nav>
    </div>
  );

  return (
    <>
      <aside
        aria-label="Mục lục Portfolio"
        className="hidden lg:block w-[300px] xl:w-[320px] shrink-0 sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto pastel-sidebar-surface border-r border-white/70 dark:border-[#4B2B52] no-print"
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục di động"
        >
          <div
            className="absolute inset-0 bg-[#2C1226]/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-[300px] max-w-[86vw] h-full overflow-y-auto pastel-sidebar-surface shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
