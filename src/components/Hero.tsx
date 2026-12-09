import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Button, SegmentedControl } from 'glisse';
import { CLASS_STUDENTS } from '../data/classData';
import {
  LineByLineReveal,
  ParallaxDepthLayer,
} from './ScrollMotionPrimitives';
import { ProjectBlueprint } from './ProjectBlueprint';
import { Student } from '../types';

interface HeroProps {
  onOpenRsvp?: () => void;
  onReloadCurtain: () => void;
  onExploreProjects: () => void;
  onInspectFeatured?: (student: Student) => void;
  ready?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onReloadCurtain,
  onExploreProjects,
  onInspectFeatured,
  ready = true,
}) => {
  const leadStudent = CLASS_STUDENTS[0];
  const [mediaMode, setMediaMode] = useState<'visual' | 'blueprint'>('visual');

  return (
    <section className="relative min-h-[82vh] flex flex-col justify-center pt-28 sm:pt-32 pb-16 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto">
      {/* Main Editorial Split: Spacious Display Typography Left, Lead Project Visual / Blueprint Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-7 relative z-20 flex flex-col justify-center">
          <LineByLineReveal
            as="h1"
            immediate
            ready={ready}
            lines={[
              'Engineering the',
              'Next Generation of',
              'Foundational Systems',
            ]}
            accentWord="Generation"
            accentColor="#e0b536"
            className="text-[clamp(2.85rem,6vw,5.4rem)] font-bold tracking-[-0.03em] leading-[1.01] mb-8"
          />

          <ParallaxDepthLayer offsetRange={[-8, 8]}>
            <p className="layer-body text-base sm:text-xl text-[#C4C0B6] max-w-xl leading-[1.65] mb-9 font-normal">
              Class of 2026 capstone exhibition across decentralized AI, post-quantum cryptography, autonomous robotics, and computational bio-design.
            </p>

            <div className="layer-meta flex flex-wrap items-center gap-4">
              <Button
                variant="filled"
                tint="#e0b836"
                size="lg"
                onClick={onExploreProjects}
                style={{ color: '#ffffff', backgroundColor: '#e0b836' }}
                className="text-xs uppercase tracking-[0.12em] font-semibold"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={onReloadCurtain}
                className="text-xs uppercase tracking-[0.12em] font-semibold"
              >
                Reload Curtain
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </ParallaxDepthLayer>
        </div>

        {/* Clean Lead Project Visual / Architectural Blueprint Switch */}
        <div className="lg:col-span-5 relative z-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#F1EDE4]/15 bg-[#121E24]/70">
            {mediaMode === 'visual' ? (
              <img
                src={leadStudent.project.imageUrl}
                alt={`${leadStudent.project.title} showcase render`}
                decoding="async"
                className="w-full h-full object-cover"
              />
            ) : (
              <ProjectBlueprint student={leadStudent} className="w-full h-full p-6 sm:p-8" />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <SegmentedControl
              aria-label="Hero project view mode"
              size="sm"
              value={mediaMode}
              onValueChange={(val) => setMediaMode(val as 'visual' | 'blueprint')}
              style={{ '--lg-tab-width': '92px' } as React.CSSProperties}
              items={[
                { value: 'visual', label: 'Visual' },
                { value: 'blueprint', label: 'Blueprint' },
              ]}
            />

            <button
              type="button"
              onClick={() =>
                onInspectFeatured ? onInspectFeatured(leadStudent) : onExploreProjects()
              }
              className="text-xs uppercase tracking-[0.14em] text-[#F1EDE4] hover:text-[#E05336] font-semibold cursor-pointer whitespace-nowrap transition-colors"
            >
              {leadStudent.project.title.split(':')[0]} · Inspect →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
