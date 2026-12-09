import React, { useState } from 'react';
import { CLASS_STUDENTS } from '../data/classData';
import { Student } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { LineByLineReveal, LinearLightText } from './ScrollMotionPrimitives';
import { ProjectBlueprint } from './ProjectBlueprint';

interface ThreeDCardZoomProps {
  onSelectStudent?: (student: Student) => void;
}

export const ThreeDCardZoom: React.FC<ThreeDCardZoomProps> = ({ onSelectStudent }) => {
  const featured = [CLASS_STUDENTS[1], CLASS_STUDENTS[2]];
  const [mediaMode, setMediaMode] = useState<'visual' | 'blueprint'>('visual');

  return (
    <section
      id="featured-systems"
      className="py-14 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto relative"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <LineByLineReveal
          as="h2"
          lines={['Hardware & Post-Quantum Breakthroughs']}
          className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.025em] max-w-3xl"
        />

        {/* Media Switch */}
        <div className="layer-tag flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => setMediaMode('visual')}
            className={`pb-1.5 text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer border-b-2 ${
              mediaMode === 'visual'
                ? 'border-[#e5c158] text-[#e5c158] font-semibold'
                : 'border-transparent text-[#e5e2d5] hover:text-white'
            }`}
          >
            Visual Renders
          </button>
          <button
            type="button"
            onClick={() => setMediaMode('blueprint')}
            className={`pb-1.5 text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer border-b-2 ${
              mediaMode === 'blueprint'
                ? 'border-[#e5c158] text-[#e5c158] font-semibold'
                : 'border-transparent text-[#e5e2d5] hover:text-white'
            }`}
          >
            Architecture Blueprints
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {featured.map((student) => (
          <article
            key={student.id}
            className="liquid-glass-elevated flex flex-col justify-between h-full"
          >
            <div>
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-6 bg-transparent">
                {mediaMode === 'visual' ? (
                  <img
                    src={student.project.imageUrl}
                    alt={`${student.project.title} technical render`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ProjectBlueprint student={student} className="rounded-xl" />
                )}
              </div>

              <p className="layer-tag text-xs uppercase tracking-wider text-[#e5c158] font-medium mb-2">
                {student.project.category}
              </p>

              <LinearLightText
                as="h3"
                className="layer-title font-display text-2xl sm:text-3xl font-bold leading-[1.2] mb-3"
              >
                {student.project.title}
              </LinearLightText>

              <p className="layer-body text-base text-[#f5f3e7] mb-6 leading-[1.65]">
                {student.project.description}
              </p>
            </div>

            <div className="layer-meta flex items-center justify-between pt-2 gap-4">
              <span className="text-sm font-medium text-white">{student.name}</span>
              {onSelectStudent ? (
                <button
                  onClick={() => onSelectStudent(student)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#e5c158] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  Inspect Project <ArrowUpRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="#projects"
                  className="text-xs font-semibold uppercase tracking-wider text-[#e5c158] hover:text-white flex items-center gap-1 whitespace-nowrap"
                >
                  View Gallery <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
