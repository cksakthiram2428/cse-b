import React from 'react';
import { LineByLineReveal } from './ScrollMotionPrimitives';

export const CollegeHeaderSection: React.FC = () => {
  return (
    <section
      aria-label="Institution and Department"
      className="relative pt-20 pb-14 sm:pt-28 sm:pb-16 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center justify-items-center gap-6 sm:gap-10">
        {/* Left: Hindusthan Educational and Charitable Trust Logo */}
        <div className="layer-meta flex items-center justify-center rounded-xl bg-white p-2.5 sm:p-3 border border-[#F1EDE4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] shrink-0">
          <img
            src="/assets/aistudio/image_1a96ce80.png"
            alt="Hindusthan Educational and Charitable Trust logo"
            decoding="async"
            className="h-20 sm:h-24 w-auto object-contain"
          />
        </div>

        {/* Center: Institution, Department & Section */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <LineByLineReveal
            as="h2"
            lines={['Hindusthan Institute of Technology']}
            accentWord="Hindusthan"
            accentColor="#e0b536"
            className="font-display text-[clamp(1.75rem,3.4vw,3.1rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F1EDE4]"
          />

          <p className="layer-body mt-3 text-base sm:text-xl font-medium tracking-[0.02em] text-[#C4C0B6] leading-relaxed">
            Department of Computer Science and Engineering
          </p>

          <div className="layer-meta mt-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#e0b536]/55" aria-hidden="true" />
            <span className="font-mono-tabular text-sm sm:text-base font-semibold uppercase tracking-[0.28em] text-[#e0b536]">
              CSE-B
            </span>
            <span className="h-px w-10 bg-[#e0b536]/55" aria-hidden="true" />
          </div>
        </div>

        {/* Right: NBA (National Board of Accreditation) Logo */}
        <div className="layer-meta flex items-center justify-center rounded-xl bg-white p-2.5 sm:p-3 border border-[#F1EDE4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] shrink-0">
          <img
            src="/assets/aistudio/image_10c278ed.png"
            alt="National Board of Accreditation (NBA) logo"
            decoding="async"
            className="h-20 sm:h-24 w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};
