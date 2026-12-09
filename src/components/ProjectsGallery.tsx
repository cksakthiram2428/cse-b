import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { CLASS_STUDENTS } from '../data/classData';
import { Student } from '../types';
import { Search, Github, ExternalLink, ChevronUp, ChevronDown } from 'lucide-react';
import { LineByLineReveal } from './ScrollMotionPrimitives';
import { StudentMonogram } from './StudentMonogram';
import { ProjectBlueprint } from './ProjectBlueprint';

interface ProjectsGalleryProps {
  aiSummaries: Record<string, string>;
  aiImages: Record<string, string>;
  onSelectStudent: (student: Student | null) => void;
  onTrackEvent?: (eventType: 'projectView') => void;
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  aiSummaries,
  aiImages,
  onSelectStudent,
  onTrackEvent,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mediaMode, setMediaMode] = useState<'visual' | 'blueprint'>('visual');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredStudents = CLASS_STUDENTS.filter((student) => {
    const q = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(q) ||
      student.project.category.toLowerCase().includes(q) ||
      student.project.title.toLowerCase().includes(q) ||
      student.project.description.toLowerCase().includes(q)
    );
  });

  const totalItems = filteredStudents.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, totalItems - 1));
  const useStickyStack = !prefersReducedMotion && totalItems > 1;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!useStickyStack || totalItems <= 1) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const idx = Math.min(totalItems - 1, Math.floor(clamped * totalItems * 0.999));
    setActiveIndex(idx);
    setRevealedCount((prev) => Math.max(prev, idx + 1));
  });

  const handleOpenStudent = (student: Student) => {
    onTrackEvent?.('projectView');
    onSelectStudent(student);
  };

  const jumpToProject = (idx: number) => {
    const targetIdx = Math.max(0, Math.min(totalItems - 1, idx));
    setActiveIndex(targetIdx);
    setRevealedCount((prev) => Math.max(prev, targetIdx + 1));

    if (useStickyStack && sectionRef.current && totalItems > 1) {
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
      const fraction = (targetIdx + 0.15) / totalItems;
      window.scrollTo({
        top: sectionTop + scrollable * fraction,
        behavior: 'smooth',
      });
    }
  };

  const activeStudent = filteredStudents[safeIndex];
  const stackHeightStyle = useStickyStack
    ? { minHeight: `${Math.max(180, totalItems * 38 + 65)}vh` }
    : undefined;

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={stackHeightStyle}
      className="relative px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto py-12"
    >
      <div className={useStickyStack ? 'sticky top-20 pt-2 pb-8' : 'py-2'}>
        {/* Monumental Main Section Heading + Compact Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <LineByLineReveal
            as="h2"
            lines={['Class Capstone Projects']}
            className="text-[clamp(3rem,7.2vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]"
          />

          <div className="flex flex-wrap items-center gap-6 shrink-0">
            {/* Visuals / Blueprints Media Switch */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMediaMode('visual')}
                className={`pb-1 text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer border-b-2 ${
                  mediaMode === 'visual'
                    ? 'border-[#e5c158] text-[#e5c158] font-semibold'
                    : 'border-transparent text-[#e5e2d5] hover:text-white'
                }`}
              >
                Visuals
              </button>
              <button
                type="button"
                onClick={() => setMediaMode('blueprint')}
                className={`pb-1 text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer border-b-2 ${
                  mediaMode === 'blueprint'
                    ? 'border-[#e5c158] text-[#e5c158] font-semibold'
                    : 'border-transparent text-[#e5e2d5] hover:text-white'
                }`}
              >
                Blueprints
              </button>
            </div>

            {/* Clean Search */}
            <div className="relative w-56 sm:w-64">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#e5e2d5]" />
              <input
                type="text"
                aria-label="Search capstone projects"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(0);
                  setRevealedCount(1);
                }}
                className="w-full bg-transparent border-b border-[#d8d5c4]/40 focus:border-[#e5c158] pl-9 pr-3 py-1.5 text-sm text-white placeholder-[#d8d5c4] focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Empty State */}
        {totalItems === 0 ? (
          <div className="py-12 text-center">
            <p className="font-display text-2xl text-white mb-3">No matching projects</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveIndex(0);
              }}
              className="px-5 py-2.5 rounded-sm bg-[#e5c158] text-[#0e100f] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          /* Scroll-Driven Project Tag Stack (Left) + Elevated Text-First Project Reveal (Right) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: All Project Tags Stacked & Revealed Upon Scrolling */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {filteredStudents.map((student, idx) => {
                const isRevealed = !useStickyStack || idx < revealedCount || idx <= safeIndex;
                const isActive = idx === safeIndex;

                return (
                  <motion.button
                    key={student.id}
                    type="button"
                    onClick={() => jumpToProject(idx)}
                    initial={false}
                    animate={{
                      opacity: isRevealed ? (isActive ? 1 : 0.62) : 0.18,
                      y: isRevealed ? 0 : 18,
                    }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="group text-left bg-transparent py-2 flex items-baseline gap-4 cursor-pointer transition-opacity"
                  >
                    <span
                      className={`font-mono-tabular text-xs shrink-0 transition-colors ${
                        isActive ? 'text-[#e5c158]' : 'text-[#e5e2d5]/60'
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div className="min-w-0 flex-1 overflow-hidden">
                      <motion.span
                        initial={false}
                        animate={{
                          backgroundPosition: isRevealed ? '0% 0%' : '100% 0%',
                        }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className={`block font-display text-xl sm:text-2xl font-bold tracking-tight truncate ${
                          isActive ? 'colourful-lightup-gold' : 'colourful-lightup'
                        }`}
                      >
                        {student.project.category}
                      </motion.span>
                    </div>
                  </motion.button>
                );
              })}

              {totalItems > 1 && (
                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => jumpToProject(safeIndex - 1)}
                    disabled={safeIndex === 0}
                    aria-label="Previous project"
                    className="p-2 bg-transparent text-[#f5f3e7] hover:text-[#e5c158] disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToProject(safeIndex + 1)}
                    disabled={safeIndex === totalItems - 1}
                    aria-label="Next project"
                    className="p-2 bg-transparent text-[#f5f3e7] hover:text-[#e5c158] disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Elevated Text Hierarchy Above Compressed Image */}
            <div className="lg:col-span-7">
              {activeStudent && (
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeStudent.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 26 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -18 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-5"
                  >
                    {/* Higher-Hierarchy Large Title with Linear Colourful Light-Up */}
                    <div className="overflow-hidden">
                      <motion.h3
                        initial={
                          prefersReducedMotion
                            ? false
                            : { y: '100%', backgroundPosition: '100% 0%' }
                        }
                        animate={{ y: '0%', backgroundPosition: '0% 0%' }}
                        transition={{
                          y: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                          backgroundPosition: { duration: 1.05, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
                        }}
                        className="colourful-lightup font-display text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight"
                      >
                        {activeStudent.project.title}
                      </motion.h3>
                    </div>

                    {/* Concise Lead Description */}
                    <p className="text-base sm:text-xl text-[#f5f3e7] leading-[1.6] max-w-2xl">
                      {aiSummaries[activeStudent.id] ||
                        activeStudent.project.aiSummary ||
                        activeStudent.project.tagline}
                    </p>

                    {/* Compressed Media Frame */}
                    <div className="relative h-32 sm:h-40 w-full max-w-lg rounded-xl overflow-hidden bg-transparent">
                      {mediaMode === 'visual' ? (
                        <img
                          src={aiImages[activeStudent.id] || activeStudent.project.imageUrl}
                          alt={`${activeStudent.project.title} built by ${activeStudent.name}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ProjectBlueprint student={activeStudent} className="rounded-xl" />
                      )}
                    </div>

                    {/* Clean Author & Actions */}
                    <div className="pt-2 flex items-center justify-between gap-4 max-w-lg">
                      <div className="flex items-center gap-3 min-w-0">
                        <StudentMonogram name={activeStudent.name} size="sm" />
                        <span className="text-base font-medium text-white truncate">
                          {activeStudent.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <button
                          onClick={() => handleOpenStudent(activeStudent)}
                          className="text-xs uppercase tracking-[0.14em] font-semibold text-[#e5c158] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          Inspect
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={activeStudent.project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 bg-transparent hover:text-[#e5c158] text-[#fffce1] transition-colors"
                          aria-label={`${activeStudent.project.title} GitHub repository`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
