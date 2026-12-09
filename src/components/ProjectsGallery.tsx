import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Users } from 'lucide-react';
import { Student } from '../types';
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_PROJECTS,
  ShowcaseFilterCategory,
  getShowcaseCounts,
} from '../data/showcaseProjects';
import { ProjectsShowcase3D, ShowcaseSequenceState } from './ProjectsShowcase3D';
import {
  getCached3DProjectImage,
  request3DProjectImage,
  subscribe3DProjectImage,
} from '../three/showcaseFallback3D';

interface ProjectsGalleryProps {
  aiSummaries: Record<string, string>;
  aiImages: Record<string, string>;
  onSelectStudent: (student: Student | null) => void;
  onTrackEvent?: (eventType: 'projectView') => void;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const FRAME_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'FRAME 01 · SPACE HOLDER',
  2: 'FRAME 02 · PROJECT REVEAL',
  3: 'FRAME 03 · EXPANSION',
  4: 'FRAME 04 · TRANSITION',
};

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  aiSummaries,
  aiImages,
  onSelectStudent,
  onTrackEvent,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ShowcaseFilterCategory>('All Projects');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [frameStage, setFrameStage] = useState<1 | 2 | 3 | 4>(1);
  const [panelVisible, setPanelVisible] = useState<boolean>(false);
  const [rendered3DImages, setRendered3DImages] = useState<Record<string, string>>({});

  const sectionRef = useRef<HTMLElement>(null);
  const projectListRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const counts = useMemo(() => getShowcaseCounts(SHOWCASE_PROJECTS), []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return SHOWCASE_PROJECTS;
    return SHOWCASE_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalItems = filteredProjects.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, totalItems - 1));
  const activeProject = filteredProjects[safeIndex] ?? null;

  const sequenceRef = useRef<ShowcaseSequenceState>({
    scrollProgress: 0,
    frameStage: 1,
    openAmount: 0,
    revealAmount: 0,
    holderRotY: 0,
    activeProjectId: activeProject?.id ?? 'standby',
    activeImageUrl: activeProject ? aiImages[activeProject.student.id] || activeProject.imageUrl : '',
    activeTitle: activeProject?.name ?? 'PROJECT SHOWCASE',
    activeCategory: activeProject?.category ?? 'Space Core',
    activeStatus: activeProject?.status ?? 'Active',
    activeIndexLabel: activeProject?.indexLabel ?? '01',
  });

  const computeSequence = useCallback(
    (rawProgress: number) => {
      const p = Math.max(0, Math.min(1, rawProgress));
      const N = filteredProjects.length;

      if (N === 0) {
        sequenceRef.current = {
          scrollProgress: p,
          frameStage: 1,
          openAmount: 0.15,
          revealAmount: 0,
          holderRotY: p * Math.PI,
          activeProjectId: 'standby',
          activeImageUrl: '',
          activeTitle: selectedCategory,
          activeCategory: 'Space Core',
          activeStatus: 'Standby',
          activeIndexLabel: '00',
        };
        setFrameStage(1);
        setPanelVisible(false);
        return;
      }

      if (prefersReducedMotion) {
        const current = filteredProjects[safeIndex] ?? filteredProjects[0];
        sequenceRef.current = {
          scrollProgress: p,
          frameStage: 3,
          openAmount: 0.85,
          revealAmount: 1,
          holderRotY: safeIndex * 0.9,
          activeProjectId: current.id,
          activeImageUrl: aiImages[current.student.id] || current.imageUrl,
          activeTitle: current.name,
          activeCategory: current.category,
          activeStatus: current.status,
          activeIndexLabel: current.indexLabel,
        };
        setFrameStage(3);
        setPanelVisible(true);
        return;
      }

      const introFraction = Math.min(0.11, 1 / (N + 1.8));

      if (p <= introFraction) {
        const introT = smoothstep(0, introFraction, p);
        const firstProj = filteredProjects[0];
        sequenceRef.current = {
          scrollProgress: p,
          frameStage: 1,
          openAmount: introT * 0.28,
          revealAmount: 0,
          holderRotY: introT * 0.45,
          activeProjectId: firstProj.id,
          activeImageUrl: aiImages[firstProj.student.id] || firstProj.imageUrl,
          activeTitle: firstProj.name,
          activeCategory: firstProj.category,
          activeStatus: firstProj.status,
          activeIndexLabel: firstProj.indexLabel,
        };
        setFrameStage((prev) => (prev === 1 ? prev : 1));
        setPanelVisible((prev) => (prev ? false : prev));
        setActiveIndex((prev) => (prev === 0 ? prev : 0));
        return;
      }

      const projSpan = (p - introFraction) / Math.max(1e-5, 1 - introFraction);
      const scaled = projSpan * N;
      const idx = Math.max(0, Math.min(N - 1, Math.floor(scaled)));
      const localT = Math.max(0, Math.min(1, scaled - idx));
      const isLast = idx === N - 1;
      const retractStart = isLast ? 0.92 : 0.74;
      const baseRot = 0.45 + idx * (Math.PI * 0.72);

      let nextStage: 1 | 2 | 3 | 4 = 2;
      let openAmount = 1.0;
      let revealAmount = 1.0;
      let holderRotY = baseRot;

      if (localT < 0.28) {
        // Frame 2 (or post-rotation emergence): facets expand & image projects out of core
        const t = smoothstep(0, 0.28, localT);
        nextStage = 2;
        openAmount = 0.35 + t * 0.65;
        revealAmount = t;
        holderRotY = baseRot + t * (Math.PI * 0.24);
      } else if (localT < retractStart) {
        // Frame 3: expanded projection & smooth rotation across 45–90 degrees
        const t = (localT - 0.28) / Math.max(1e-5, retractStart - 0.28);
        nextStage = 3;
        openAmount = 1.0;
        revealAmount = 1.0;
        holderRotY = baseRot + Math.PI * 0.24 + t * (Math.PI * 0.32);
      } else {
        // Frame 4 / 5: current image retracts into core while holder turns toward next face
        const t = smoothstep(retractStart, 1.0, localT);
        nextStage = 4;
        openAmount = 1.0 - t * 0.62;
        revealAmount = 1.0 - t;
        holderRotY = baseRot + Math.PI * 0.56 + t * (Math.PI * 0.16);
      }

      const currentProj = filteredProjects[idx];
      sequenceRef.current = {
        scrollProgress: p,
        frameStage: nextStage,
        openAmount,
        revealAmount,
        holderRotY,
        activeProjectId: currentProj.id,
        activeImageUrl: aiImages[currentProj.student.id] || currentProj.imageUrl,
        activeTitle: currentProj.name,
        activeCategory: currentProj.category,
        activeStatus: currentProj.status,
        activeIndexLabel: currentProj.indexLabel,
      };

      const shouldShowPanel = revealAmount > 0.14;
      setActiveIndex((prev) => (prev === idx ? prev : idx));
      setFrameStage((prev) => (prev === nextStage ? prev : nextStage));
      setPanelVisible((prev) => (prev === shouldShowPanel ? prev : shouldShowPanel));
    },
    [filteredProjects, prefersReducedMotion, safeIndex, selectedCategory, aiImages]
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    computeSequence(latest);
  });

  // Sync sequence immediately when category filter, AI images, or reduced-motion changes
  useEffect(() => {
    computeSequence(scrollYProgress.get());
  }, [computeSequence, scrollYProgress]);

  // Gently keep active item visible inside the left rail's own scroll container (without scrolling window)
  useEffect(() => {
    const listEl = projectListRef.current;
    if (!listEl) return;
    const activeBtn = listEl.querySelector<HTMLElement>('[data-active="true"]');
    if (!activeBtn) return;
    const top = activeBtn.offsetTop - listEl.offsetTop;
    const bottom = top + activeBtn.offsetHeight;
    if (top < listEl.scrollTop) {
      listEl.scrollTop = top;
    } else if (bottom > listEl.scrollTop + listEl.clientHeight) {
      listEl.scrollTop = bottom - listEl.clientHeight;
    }
  }, [safeIndex, selectedCategory]);

  // Bake 3D studio renders for any showcase projects without a static 3D JPG
  useEffect(() => {
    const active = filteredProjects[safeIndex];
    if (!active || active.imageUrl || aiImages[active.student.id]) return;

    const cached =
      getCached3DProjectImage(active.id) ?? request3DProjectImage(active.id, true);
    if (cached) {
      setRendered3DImages((prev) =>
        prev[active.id] === cached.dataUrl ? prev : { ...prev, [active.id]: cached.dataUrl }
      );
      return;
    }

    const unsub = subscribe3DProjectImage(active.id, (render) => {
      setRendered3DImages((prev) =>
        prev[active.id] === render.dataUrl ? prev : { ...prev, [active.id]: render.dataUrl }
      );
    });
    return unsub;
  }, [filteredProjects, safeIndex, aiImages]);

  const scrollToProjectIndex = (idx: number) => {
    if (totalItems === 0) return;
    const clampedIdx = Math.max(0, Math.min(totalItems - 1, idx));
    setActiveIndex(clampedIdx);

    if (prefersReducedMotion || !sectionRef.current) {
      computeSequence(1);
      return;
    }

    const introFraction = Math.min(0.11, 1 / (totalItems + 1.8));
    const targetSpan = (clampedIdx + 0.48) / totalItems;
    const targetProgress = introFraction + targetSpan * (1 - introFraction);

    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);

    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const handleCategoryChange = (category: ShowcaseFilterCategory) => {
    setSelectedCategory(category);
    setActiveIndex(0);

    const nextItems =
      category === 'All Projects'
        ? SHOWCASE_PROJECTS
        : SHOWCASE_PROJECTS.filter((p) => p.category === category);

    if (nextItems.length > 0 && sectionRef.current && !prefersReducedMotion) {
      const introFraction = Math.min(0.11, 1 / (nextItems.length + 1.8));
      const targetProgress = introFraction + (0.45 / nextItems.length) * (1 - introFraction);
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
      if (rect.top <= 40 && rect.bottom >= window.innerHeight * 0.5) {
        window.scrollTo({
          top: sectionTop + scrollable * targetProgress,
          behavior: 'smooth',
        });
      }
    }
  };

  const handleInspectProject = (student: Student) => {
    onTrackEvent?.('projectView');
    onSelectStudent(student);
  };

  const vhPerProject = totalItems > 14 ? 42 : totalItems > 8 ? 58 : 82;
  const scrollTrackHeight =
    prefersReducedMotion || totalItems === 0
      ? '115vh'
      : `${Math.max(260, (totalItems + 1) * vhPerProject)}vh`;

  const displayCounter =
    totalItems > 0
      ? `${String(safeIndex + 1).padStart(2, '0')} / ${String(totalItems).padStart(2, '0')}`
      : '00 / 00';

  const activeMediaSrc = activeProject
    ? aiImages[activeProject.student.id] ||
      activeProject.imageUrl ||
      rendered3DImages[activeProject.id] ||
      ''
    : '';

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={{
        minHeight: scrollTrackHeight,
      }}
      className="relative w-full bg-[#0e100f]/42 text-white"
    >
      {/* Top & bottom subtle translucent blend with adjacent sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-20 z-20"
        style={{ background: 'linear-gradient(to bottom, rgba(14, 16, 15, 0.55) 0%, transparent 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 z-20"
        style={{ background: 'linear-gradient(to top, rgba(14, 16, 15, 0.55) 0%, transparent 100%)' }}
      />

      {/* Sticky Full-Viewport 3D Space Showcase Chamber */}
      <div
        className={
          prefersReducedMotion
            ? 'relative min-h-screen w-full overflow-hidden flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-12'
            : 'sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-16 pb-4 sm:pt-22 sm:pb-8'
        }
      >
        {/* Central Anchored 3D Space Scene */}
        <ProjectsShowcase3D
          sectionRef={sectionRef}
          sequenceRef={sequenceRef}
          projects={filteredProjects}
          aiImages={aiImages}
          prefersReducedMotion={prefersReducedMotion}
        />

        {/* Top Header: Heading + Subtitle + Three Category Stats */}
        <header className="relative z-10 max-w-[1400px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-3 pointer-events-auto">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#38bdf8] mb-1">
              3D Spatial Exhibition
            </p>
            <h2 className="font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-none text-white">
              PROJECT <span className="text-[#e5c158]">SHOWCASE</span>
            </h2>
            <p className="text-xs sm:text-base text-[#cbd5e1] mt-1 tracking-wide">
              Innovating Beyond Boundaries
            </p>
          </div>

          {/* Three Project Statistics */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 bg-[#0e100f]/40 px-3.5 py-2 rounded-lg">
            <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8]" aria-hidden="true" />
              <span className="text-[#cbd5e1]">Software</span>
              <span className="text-[#64748b]">–</span>
              <span className="font-mono-tabular font-semibold text-white">
                {counts.software} Projects
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#e5c158]" aria-hidden="true" />
              <span className="text-[#cbd5e1]">Hardware</span>
              <span className="text-[#64748b]">–</span>
              <span className="font-mono-tabular font-semibold text-white">
                {counts.hardware} Projects
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" aria-hidden="true" />
              <span className="text-[#cbd5e1]">Startup</span>
              <span className="text-[#64748b]">–</span>
              <span className="font-mono-tabular font-semibold text-white">
                {counts.startup} Projects
              </span>
            </div>
          </div>
        </header>

        {/* Middle Spatial Grid: Left Category Nav + Center Open 3D Stage + Right Project Info Panel */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-center my-2 pointer-events-none">
          {/* Left Futuristic Category Navigation */}
          <aside className="lg:col-span-3 flex flex-col gap-3 pointer-events-auto self-start lg:self-center">
            <nav
              aria-label="Project showcase categories"
              className="bg-[#0e100f]/45 rounded-xl p-2.5 sm:p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#e5c158]">
                  Categories
                </span>
                <span className="font-mono-tabular text-xs font-semibold text-[#38bdf8]">
                  {displayCounter}
                </span>
              </div>

              <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {SHOWCASE_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  const categoryCount =
                    category === 'All Projects'
                      ? counts.total
                      : category === 'Software'
                      ? counts.software
                      : category === 'Hardware'
                      ? counts.hardware
                      : counts.startup;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      className={`group flex items-center justify-between gap-2.5 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-lg text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#e5c158]/16 text-[#e5c158]'
                          : 'bg-transparent text-[#cbd5e1] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-[#e5c158]' : 'bg-[#38bdf8]/45 group-hover:bg-[#38bdf8]'
                          }`}
                        />
                        {category}
                      </span>
                      <span className="font-mono-tabular text-[11px] opacity-75">
                        {String(categoryCount).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Scrollable Quick-Jump Project Index (Desktop) */}
              {totalItems > 0 && (
                <div className="hidden lg:block mt-4">
                  <div className="text-[10px] font-mono-tabular uppercase tracking-[0.18em] text-[#94a3b8] mb-1.5">
                    Sequence Index
                  </div>
                  <div
                    ref={projectListRef}
                    className="flex flex-col gap-1 max-h-[18vh] overflow-y-auto pr-1"
                  >
                    {filteredProjects.map((item, idx) => {
                      const isSelected = idx === safeIndex && (panelVisible || prefersReducedMotion);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-active={isSelected ? 'true' : 'false'}
                          onClick={() => scrollToProjectIndex(idx)}
                          className={`flex items-center gap-2 px-2 py-1 rounded text-left text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#38bdf8]/16 text-white'
                              : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="font-mono-tabular text-[10px] text-[#e5c158] shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate">{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Manual Sequence Step Controls */}
              {totalItems > 1 && (
                <div className="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToProjectIndex(safeIndex - 1)}
                    disabled={safeIndex === 0 && frameStage === 1}
                    aria-label="Previous showcase project"
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-xs text-[#e2e8f0] hover:text-[#38bdf8] disabled:opacity-35 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <span className="font-mono-tabular text-[10px] tracking-wider text-[#94a3b8] uppercase hidden sm:inline">
                    {FRAME_LABELS[frameStage].split('·')[0].trim()}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToProjectIndex(
                        frameStage === 1 ? 0 : Math.min(totalItems - 1, safeIndex + 1)
                      )
                    }
                    disabled={safeIndex === totalItems - 1 && frameStage >= 3}
                    aria-label="Next showcase project"
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-xs text-[#e2e8f0] hover:text-[#e5c158] disabled:opacity-35 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </nav>
          </aside>

          {/* Center Zone: Unobstructed Viewing Aperture for the 3D Crystalline Holder */}
          <div className="hidden lg:block lg:col-span-5 h-full" aria-hidden="true" />

          {/* Right Floating Glassmorphic Project Information Panel */}
          <div className="lg:col-span-4 flex justify-end self-end lg:self-center pointer-events-auto">
            <AnimatePresence mode="wait">
              {!panelVisible && !prefersReducedMotion ? (
                /* Frame 1 State: Compact Space Holder Briefing while central core & orbital rings take focus */
                <motion.div
                  key="frame-1-holder"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-sm rounded-2xl bg-[#0e100f]/45 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2 text-[#e5c158] font-mono-tabular text-[11px] uppercase tracking-[0.18em] mb-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    {FRAME_LABELS[1]}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1.5">
                    Crystalline Artifact Standby
                  </h3>
                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-3">
                    Scroll down to rotate the crystalline holder and project each{' '}
                    {selectedCategory === 'All Projects' ? 'capstone' : selectedCategory.toLowerCase()}{' '}
                    artifact from its glowing core.
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToProjectIndex(0)}
                    className="px-4 py-2 rounded-lg bg-[#38bdf8]/16 text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#0e100f] font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Project First Artifact
                  </button>
                </motion.div>
              ) : activeProject ? (
                /* Frames 2–5 State: Floating Translucent Project Information Panel */
                <motion.article
                  key={activeProject.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 18, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -12, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-md rounded-2xl bg-[#0e100f]/48 p-4 sm:p-6"
                >
                  {/* Category + Status */}
                  <div className="flex items-center justify-between gap-3 text-[11px] font-mono-tabular uppercase tracking-[0.16em] mb-2">
                    <span className="text-[#e5c158] font-semibold truncate">
                      {activeProject.category}
                    </span>
                    <span className="text-[#38bdf8] shrink-0 whitespace-nowrap">
                      {activeProject.status}
                    </span>
                  </div>

                  {/* Project Name */}
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-snug mb-2.5">
                    {activeProject.name}
                  </h3>

                  {/* Project Image Preview inside Right Panel with Top-Middle Uppercase Title */}
                  <div className="hidden lg:block relative h-36 w-full rounded-xl overflow-hidden mb-3 bg-[#141716]/45">
                    {activeMediaSrc ? (
                      <>
                        <img
                          src={activeMediaSrc}
                          alt={activeProject.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover brightness-[1.3] contrast-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0e100f]/82 via-[#0e100f]/40 to-transparent"
                        />
                        <div className="pointer-events-none absolute inset-x-3 top-2.5 flex flex-col items-center text-center gap-0.5">
                          <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#e5c158]">
                            {String(safeIndex + 1).padStart(2, '0')} · {activeProject.category}
                          </span>
                          <p className="font-display text-xs font-bold uppercase tracking-wide text-white leading-tight line-clamp-1">
                            {activeProject.name}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div
                        className="w-full h-full flex flex-col justify-between p-4 relative"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)',
                          backgroundSize: '24px 24px',
                        }}
                      >
                        <div className="flex flex-col items-center text-center gap-0.5 text-[10px] font-mono-tabular uppercase tracking-[0.18em] text-[#38bdf8]">
                          <span>
                            {String(safeIndex + 1).padStart(2, '0')} · {activeProject.category} · {activeProject.status}
                          </span>
                          <p className="font-display text-xs font-bold uppercase text-white line-clamp-1 mt-0.5">
                            {activeProject.name}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Project Description */}
                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed line-clamp-2 lg:line-clamp-3 mb-3">
                    {aiSummaries[activeProject.student.id] || activeProject.description}
                  </p>

                  {/* Team Members (only displayed when present) */}
                  {activeProject.teamMembers.length > 0 && (
                    <div className="flex items-start gap-2 text-xs text-[#94a3b8] mb-3">
                      <Users className="w-3.5 h-3.5 text-[#38bdf8] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">
                        {activeProject.isSolo
                          ? `${activeProject.teamMembers[0]} (Solo)`
                          : activeProject.teamMembers.join(', ')}
                      </span>
                    </div>
                  )}

                  {/* View Project Button */}
                  <div className="flex items-center justify-between gap-4 pt-3">
                    <span className="font-mono-tabular text-[11px] text-[#94a3b8]">
                      Artifact {String(safeIndex + 1).padStart(2, '0')} of{' '}
                      {String(totalItems).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleInspectProject(activeProject.student)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e5c158] hover:bg-white text-[#05070e] font-semibold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      View Project
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Subtle Showcase Progress Strip */}
        <footer className="relative z-10 max-w-[1400px] w-full mx-auto flex items-center justify-between gap-4 text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-[#94a3b8] pointer-events-auto">
          <span className="text-[#38bdf8]">{FRAME_LABELS[frameStage]}</span>
          <div className="hidden sm:flex items-center gap-2 flex-1 max-w-xs">
            <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#38bdf8] via-[#8b5cf6] to-[#e5c158] transition-all duration-300"
                style={{
                  width:
                    totalItems > 0
                      ? `${Math.max(10, ((safeIndex + (panelVisible ? 1 : 0.25)) / totalItems) * 100)}%`
                      : '100%',
                }}
              />
            </div>
          </div>
          <span>Scroll to rotate exhibition</span>
        </footer>
      </div>
    </section>
  );
};
