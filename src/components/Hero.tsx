import React, { useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { CLASS_STUDENTS } from '../data/classData';
import {
  LineByLineReveal,
  LinearLightText,
  ParallaxDepthLayer,
  ZoomCard3D,
} from './ScrollMotionPrimitives';
import { StudentMonogram } from './StudentMonogram';
import { ProjectBlueprint } from './ProjectBlueprint';
import { Student } from '../types';

interface HeroProps {
  onOpenRsvp: () => void;
  onExploreProjects: () => void;
  onInspectFeatured?: (student: Student) => void;
  ready?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenRsvp,
  onExploreProjects,
  onInspectFeatured,
  ready = true,
}) => {
  const leadStudent = CLASS_STUDENTS[0];
  const [mediaMode, setMediaMode] = useState<'visual' | 'blueprint'>('visual');

  const kpis = [
    { value: '24', label: 'Graduating Scholars' },
    { value: '24', label: 'Capstone Systems' },
    { value: '100%', label: 'Research & Industry Placement' },
    { value: '3.94', label: 'Cumulative Class GPA' },
  ];

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-between pt-28 pb-12 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto">
      {/* Top Band: Spacious Main Heading Without Eyebrow */}
      <div className="mb-12 lg:mb-16 max-w-5xl">
        <LineByLineReveal
          as="h1"
          immediate
          ready={ready}
          lines={[
            'Engineering the',
            'Next Generation of',
            'Foundational Systems',
          ]}
          accentLineIndex={1}
          className="text-[clamp(2.75rem,6vw,5.25rem)] font-bold tracking-[-0.03em] leading-[1.02]"
        />
      </div>

      {/* Middle Band: Spread Across Screen — Lead Copy & Buttons Left, Featured Media Switch Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end mb-14">
        <ParallaxDepthLayer
          offsetRange={[-8, 8]}
          className="lg:col-span-5 flex flex-col justify-end"
        >
          <p className="layer-body text-base sm:text-xl text-[#f5f3e7] max-w-md leading-[1.65] mb-8 font-normal">
            Class of 2026 capstone exhibition across decentralized AI, post-quantum cryptography, autonomous robotics, and computational bio-design.
          </p>

          <div className="layer-meta flex flex-wrap items-center gap-6">
            <button
              onClick={onExploreProjects}
              className="px-6 py-3.5 rounded-sm bg-[#e5c158] text-[#0e100f] hover:bg-[#fffce1] font-semibold text-xs uppercase tracking-[0.14em] transition-colors flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenRsvp}
              className="py-3 bg-transparent text-[#fffce1] hover:text-[#e5c158] font-semibold text-xs uppercase tracking-[0.14em] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              Reserve Ceremony Pass
              <ArrowDownRight className="w-4 h-4 text-[#e5c158]" />
            </button>
          </div>
        </ParallaxDepthLayer>

        {/* Right Wide Spotlight with Media Switch & Uncropped 16:10 Imagery */}
        <div className="lg:col-span-7">
          <ZoomCard3D className="w-full liquid-glass-elevated grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.16em] text-[#e5c158] font-medium">
                  {leadStudent.project.category}
                </span>

                {/* Media Switch */}
                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setMediaMode('visual')}
                    className={`pb-0.5 transition-colors cursor-pointer border-b ${
                      mediaMode === 'visual'
                        ? 'border-[#e5c158] text-white font-semibold'
                        : 'border-transparent text-[#e5e2d5]/70 hover:text-white'
                    }`}
                  >
                    Visual
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaMode('blueprint')}
                    className={`pb-0.5 transition-colors cursor-pointer border-b ${
                      mediaMode === 'blueprint'
                        ? 'border-[#e5c158] text-white font-semibold'
                        : 'border-transparent text-[#e5e2d5]/70 hover:text-white'
                    }`}
                  >
                    Blueprint
                  </button>
                </div>
              </div>

              <LinearLightText
                as="h2"
                ready={ready}
                className="layer-title font-display text-2xl sm:text-3xl font-bold leading-[1.18]"
              >
                {leadStudent.project.title}
              </LinearLightText>

              <p className="layer-body text-sm sm:text-base text-[#e5e2d5] leading-relaxed">
                {leadStudent.project.tagline}
              </p>

              <div className="layer-meta flex items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-3">
                  <StudentMonogram name={leadStudent.name} size="sm" />
                  <p className="text-sm font-medium text-white">{leadStudent.name}</p>
                </div>
                <button
                  onClick={() =>
                    onInspectFeatured ? onInspectFeatured(leadStudent) : onExploreProjects()
                  }
                  className="text-xs uppercase tracking-widest text-[#e5c158] hover:text-white font-semibold cursor-pointer whitespace-nowrap"
                >
                  Inspect →
                </button>
              </div>
            </div>

            <div className="sm:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-transparent">
                {mediaMode === 'visual' ? (
                  <img
                    src={leadStudent.project.imageUrl}
                    alt={`${leadStudent.project.title} visualization`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ProjectBlueprint student={leadStudent} className="rounded-xl" />
                )}
              </div>
            </div>
          </ZoomCard3D>
        </div>
      </div>

      {/* Bottom Band: Spread Metrics Across Screen */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-6">
        {kpis.map((kpi) => (
          <ZoomCard3D key={kpi.label} className="liquid-glass">
            <LinearLightText
              as="div"
              gold
              ready={ready}
              className="layer-title font-mono-tabular text-3xl sm:text-4xl font-semibold mb-1.5"
            >
              {kpi.value}
            </LinearLightText>
            <div className="layer-body text-sm sm:text-base font-normal text-[#e5e2d5]">
              {kpi.label}
            </div>
          </ZoomCard3D>
        ))}
      </div>
    </section>
  );
};
