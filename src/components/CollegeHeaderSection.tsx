import React from 'react';
import { LineByLineReveal } from './ScrollMotionPrimitives';

export const CollegeHeaderSection: React.FC = () => {
  return (
    <section
      id="college-header"
      aria-label="Institution, Department and Class Tutors"
      className="relative min-h-[100dvh] flex flex-col justify-center pt-20 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-8 lg:px-14 max-w-[1400px] mx-auto"
    >
      {/* Mobile-only compact top row for both accreditation logos side-by-side */}
      <div className="flex md:hidden items-center justify-center gap-5 mb-5">
        <div className="layer-meta flex items-center justify-center rounded-xl bg-white p-2 border border-[#F1EDE4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] shrink-0">
          <img
            src="/assets/aistudio/image_1a96ce80.png"
            alt="Hindusthan Educational and Charitable Trust logo"
            decoding="async"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </div>
        <div className="layer-meta flex items-center justify-center rounded-xl bg-white p-2 border border-[#F1EDE4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] shrink-0">
          <img
            src="/assets/aistudio/image_10c278ed.png"
            alt="National Board of Accreditation (NBA) logo"
            decoding="async"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center justify-items-center gap-6 sm:gap-10">
        {/* Left (Desktop/Tablet): Hindusthan Educational and Charitable Trust Logo */}
        <div className="hidden md:flex layer-meta items-center justify-center rounded-xl bg-white p-3 border border-[#F1EDE4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] shrink-0">
          <img
            src="/assets/aistudio/image_1a96ce80.png"
            alt="Hindusthan Educational and Charitable Trust logo"
            decoding="async"
            className="h-24 w-auto object-contain"
          />
        </div>

        {/* Center: Institution, Department & Section */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <LineByLineReveal
            as="h2"
            lines={['Hindusthan Institute of Technology']}
            accentWord="Hindusthan"
            accentColor="#e0b536"
            className="font-display text-[clamp(1.45rem,5.4vw,3.1rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F1EDE4]"
          />

          <p className="layer-body mt-2.5 sm:mt-3 text-sm sm:text-xl font-medium tracking-[0.02em] text-[#C4C0B6] leading-relaxed">
            Department of Computer Science and Engineering
          </p>

          <div className="layer-meta mt-4 sm:mt-5 flex items-center justify-center gap-4 sm:gap-7">
            <span
              className="h-[2px] w-10 sm:w-24 bg-gradient-to-r from-transparent via-[#e0b536]/80 to-[#fff3c4]"
              aria-hidden="true"
            />
            <span className="text-[#fbefef] drop-shadow-[0_0_14px_rgba(251,239,239,0.5)] font-display text-[clamp(1.85rem,7vw,3.9rem)] font-extrabold uppercase tracking-[0.22em] sm:tracking-[0.24em] leading-none select-none">
              CSE-B
            </span>
            <span
              className="h-[2px] w-10 sm:w-24 bg-gradient-to-l from-transparent via-[#e0b536]/80 to-[#fff3c4]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Right (Desktop/Tablet): NBA (National Board of Accreditation) Logo */}
        <div className="hidden md:flex layer-meta items-center justify-center rounded-xl bg-white p-3 border border-[#F1EDE4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] shrink-0">
          <img
            src="/assets/aistudio/image_10c278ed.png"
            alt="National Board of Accreditation (NBA) logo"
            decoding="async"
            className="h-24 w-auto object-contain"
          />
        </div>
      </div>

      {/* Class Tutors (Side by Side on the same page) */}
      <div className="layer-meta mt-8 sm:mt-14 max-w-3xl w-full mx-auto text-center">
        <p className="font-mono-tabular text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#e0b536] mb-3 sm:mb-4">
          Class Tutors · CSE-B
        </p>

        <div className="grid grid-cols-2 gap-3 sm:gap-8">
          <div className="rounded-xl bg-[#0e100f]/60 backdrop-blur-md border border-[#F1EDE4]/12 px-3 py-3.5 sm:px-6 sm:py-5 flex flex-col items-center justify-center">
            <h3 className="font-display text-sm sm:text-2xl font-bold text-[#F1EDE4] tracking-tight leading-snug">
              Mrs. Suganthi D
            </h3>
            <p className="font-mono-tabular text-[11px] sm:text-sm uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#e0b536] mt-1">
              AP/CSE
            </p>
          </div>

          <div className="rounded-xl bg-[#0e100f]/60 backdrop-blur-md border border-[#F1EDE4]/12 px-3 py-3.5 sm:px-6 sm:py-5 flex flex-col items-center justify-center">
            <h3 className="font-display text-sm sm:text-2xl font-bold text-[#F1EDE4] tracking-tight leading-snug">
              Mrs. Banupriya M
            </h3>
            <p className="font-mono-tabular text-[11px] sm:text-sm uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#e0b536] mt-1">
              AP/CSE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
