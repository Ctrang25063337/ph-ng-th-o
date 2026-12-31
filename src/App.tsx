/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowDown, Moon, Sun } from 'lucide-react';
import { CoverPage } from './components/CoverPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LightboxModal } from './components/LightboxModal';
import { PastelBackdrop } from './components/PastelBackdrop';
import { ProfileEditModal } from './components/ProfileEditModal';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ProjectsPage } from './components/ProjectsPage';
import { ReflectionPage } from './components/ReflectionPage';
import { Sidebar } from './components/Sidebar';
import { StarSparkleEffect } from './components/StarSparkleEffect';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_REFLECTION,
} from './data/defaultData';
import { EvidenceImage, PageRoute, ProfileData, ProjectItem, ReflectionData } from './types';

const STORAGE_KEYS = {
  profile: 'pastel-portfolio-profile-v6',
  profileLegacy: 'pastel-portfolio-profile-v5',
  projects: 'pastel-portfolio-projects-v5',
  projectsLegacyList: [
    'pastel-portfolio-projects-v4',
    'pastel-portfolio-projects-v3',
    'pastel-portfolio-projects-v2',
  ],
  docLinkMigrationFlag: 'pastel-portfolio-doclinks-migrated-v5',
  reflection: 'pastel-portfolio-reflection-v5',
  theme: 'pastel-portfolio-theme',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadInitialProfile(): ProfileData {
  try {
    const rawV5 = localStorage.getItem(STORAGE_KEYS.profile);
    if (rawV5) return JSON.parse(rawV5) as ProfileData;

    const legacy = readJson<ProfileData | null>(STORAGE_KEYS.profileLegacy, null);
    if (legacy) {
      return {
        ...DEFAULT_PROFILE,
        ...(legacy.portraitUrl ? { portraitUrl: legacy.portraitUrl } : {}),
      };
    }
  } catch {}
  return DEFAULT_PROFILE;
}

function collectLegacyDocLinks(): Map<string, { docLink: string; docLinkLabel?: string }> {
  const recovered = new Map<string, { docLink: string; docLinkLabel?: string }>();
  for (const key of STORAGE_KEYS.projectsLegacyList) {
    const list = readJson<ProjectItem[]>(key, []);
    for (const item of list) {
      if (item?.id && item.docLink && !recovered.has(item.id)) {
        recovered.set(item.id, {
          docLink: item.docLink,
          docLinkLabel: item.docLinkLabel,
        });
      }
    }
  }
  return recovered;
}

function loadInitialProjects(): ProjectItem[] {
  try {
    const rawCurrent = localStorage.getItem(STORAGE_KEYS.projects);
    const alreadyMigrated =
      localStorage.getItem(STORAGE_KEYS.docLinkMigrationFlag) === '1';

    const baseProjects = rawCurrent
      ? (JSON.parse(rawCurrent) as ProjectItem[])
      : DEFAULT_PROJECTS;

    const merged = (list: ProjectItem[]) =>
      list.map((proj) => {
        const def = DEFAULT_PROJECTS.find((d) => d.id === proj.id);
        return def
          ? {
              ...proj,
              reportPdfUrl: proj.reportPdfUrl || def.reportPdfUrl,
              reportPdfName: proj.reportPdfName || def.reportPdfName,
              docLink: proj.docLink || def.docLink,
              docLinkLabel: proj.docLinkLabel || def.docLinkLabel,
            }
          : proj;
      });

    if (!alreadyMigrated) {
      const recovered = collectLegacyDocLinks();
      localStorage.setItem(STORAGE_KEYS.docLinkMigrationFlag, '1');
      if (recovered.size > 0) {
        return merged(
          baseProjects.map((proj) => {
            if (proj.docLink) return proj;
            const found = recovered.get(proj.id);
            return found
              ? { ...proj, docLink: found.docLink, docLinkLabel: found.docLinkLabel }
              : proj;
          })
        );
      }
    }

    return merged(baseProjects);
  } catch {}
  return DEFAULT_PROJECTS;
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => loadInitialProfile());
  const [projects, setProjects] = useState<ProjectItem[]>(() => loadInitialProjects());
  const [reflection, setReflection] = useState<ReflectionData>(() =>
    readJson<ReflectionData>(STORAGE_KEYS.reflection, DEFAULT_REFLECTION)
  );

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
    } catch {
      return false;
    }
  });

  const [route, setRoute] = useState<PageRoute>('cover');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{
    images: EvidenceImage[];
    index: number;
  } | null>(null);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  // Persist user edits
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {}
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reflection, JSON.stringify(reflection));
    } catch {}
  }, [reflection]);

  const handleOpenPortfolio = () => {
    setIsFlipping(true);
    window.setTimeout(() => {
      setRoute('home');
      setIsFlipping(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 520);
  };

  const handleNavigate = (nextRoute: PageRoute, projectId?: string) => {
    setRoute(nextRoute);
    if (nextRoute === 'project-detail' && projectId) {
      setActiveProjectId(projectId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProject = (updated: ProjectItem) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleResetAll = () => {
    setProfile(DEFAULT_PROFILE);
    setProjects(DEFAULT_PROJECTS);
    setReflection(DEFAULT_REFLECTION);
    try {
      localStorage.removeItem(STORAGE_KEYS.profile);
      localStorage.removeItem(STORAGE_KEYS.projects);
      localStorage.removeItem(STORAGE_KEYS.reflection);
    } catch {}
  };

  const activeIndex = projects.findIndex((p) => p.id === activeProjectId);
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : undefined;
  const prevProject = activeIndex > 0 ? projects[activeIndex - 1] : undefined;
  const nextProject =
    activeIndex >= 0 && activeIndex < projects.length - 1
      ? projects[activeIndex + 1]
      : undefined;

  return (
    <div className="min-h-screen relative text-[#4B2A3B] dark:text-[#FAEBF2]">
      <PastelBackdrop />
      <div className="paper-grain-overlay" aria-hidden="true" />
      <StarSparkleEffect />

      <Header
        profile={profile}
        showMenuButton={route !== 'cover'}
        onToggleMobileMenu={() => setMobileMenuOpen(true)}
        onGoCover={() => handleNavigate('cover')}
      />

      {route === 'cover' ? (
        <CoverPage
          profile={profile}
          isFlipping={isFlipping}
          onOpen={handleOpenPortfolio}
        />
      ) : (
        <div className="max-w-[1440px] mx-auto flex min-h-[calc(100vh-4rem)] pt-3 sm:pt-5 pb-10 px-0 lg:px-4 gap-0 lg:gap-4">
          <Sidebar
            profile={profile}
            projects={projects}
            currentRoute={route}
            activeProjectId={activeProjectId}
            onNavigate={handleNavigate}
            onOpenProfileEdit={() => setProfileModalOpen(true)}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main
            className="flex-1 min-w-0 bg-[#FFF9FC]/90 dark:bg-[#271731]/86 backdrop-blur-md
              lg:rounded-[26px] rounded-none border-t lg:border border-white/90 dark:border-[#55325D]
              shadow-[0_24px_60px_-28px_rgba(168,52,106,0.3)] animate-folio-open"
          >
            {route === 'home' && (
              <HomePage
                profile={profile}
                onOpenProjects={() => handleNavigate('projects')}
              />
            )}

            {route === 'projects' && (
              <ProjectsPage
                projects={projects}
                onSelectProject={(id) => handleNavigate('project-detail', id)}
                onOpenReflection={() => handleNavigate('reflection')}
              />
            )}

            {route === 'project-detail' && activeProject && (
              <ProjectDetailPage
                project={activeProject}
                prevProject={prevProject}
                nextProject={nextProject}
                onBack={() => handleNavigate('projects')}
                onNavigateProject={(id) => handleNavigate('project-detail', id)}
                onSaveProject={handleSaveProject}
                onOpenLightbox={(images, index = 0) => setLightbox({ images, index })}
              />
            )}

            {route === 'reflection' && (
              <ReflectionPage
                profile={profile}
                reflection={reflection}
                onSaveReflection={setReflection}
              />
            )}
          </main>
        </div>
      )}

      {/* Floating bottom-right action pills */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 no-print">
        <button
          type="button"
          onClick={() => window.print()}
          title="In hoặc xuất Portfolio ra PDF"
          className="soft-press h-10 px-4 rounded-full inline-flex items-center gap-1.5
            bg-[#FFD6E8] hover:bg-[#FFC4DD] dark:bg-[#5E2A4D] dark:hover:bg-[#70335C]
            border border-[#F0A9C9] dark:border-[#8C4674]
            text-[#7B274F] dark:text-[#FFE8F2] text-xs font-bold tracking-wide
            shadow-[0_8px_20px_-6px_rgba(186,56,118,0.4)] cursor-pointer"
        >
          <ArrowDown className="w-3.5 h-3.5" />
          <span>PDF</span>
        </button>

        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          title={isDark ? 'Giao diện sáng' : 'Giao diện tối'}
          className="soft-press w-12 h-12 rounded-full flex items-center justify-center
            bg-[#D9588F] hover:bg-[#C1437A] dark:bg-[#F289B5] dark:hover:bg-[#F7A2C6]
            text-white dark:text-[#27122B]
            shadow-[0_10px_24px_-6px_rgba(186,56,118,0.52)] cursor-pointer"
        >
          {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>

      <ProfileEditModal
        isOpen={profileModalOpen}
        profile={profile}
        onSave={setProfile}
        onResetAll={handleResetAll}
        onClose={() => setProfileModalOpen(false)}
      />

      <LightboxModal
        images={lightbox?.images || []}
        currentIndex={lightbox?.index ?? 0}
        onChangeIndex={(nextIdx) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
