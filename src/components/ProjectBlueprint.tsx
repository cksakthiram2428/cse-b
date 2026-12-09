import React from 'react';
import { Student } from '../types';

interface ProjectBlueprintProps {
  student: Student;
  className?: string;
}

export const ProjectBlueprint: React.FC<ProjectBlueprintProps> = ({
  student,
  className = '',
}) => {
  return (
    <div
      className={`relative w-full h-full bg-[#131614] p-4 flex flex-col justify-between overflow-hidden ${className}`}
    >
      {/* Subtle architectural schematic topology */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 400 240"
        fill="none"
      >
        <path d="M0 60 H400 M0 120 H400 M0 180 H400" stroke="#e5c158" strokeWidth="0.6" strokeDasharray="3 5" />
        <path d="M80 0 V240 M200 0 V240 M320 0 V240" stroke="#e5e2d5" strokeWidth="0.5" strokeDasharray="3 5" />
        <circle cx="80" cy="120" r="18" stroke="#38bdf8" strokeWidth="1.2" />
        <circle cx="200" cy="60" r="14" stroke="#ec4899" strokeWidth="1.2" />
        <circle cx="200" cy="180" r="14" stroke="#e5c158" strokeWidth="1.2" />
        <circle cx="320" cy="120" r="20" stroke="#e5c158" strokeWidth="1.4" />
        <path d="M98 120 L186 60 M98 120 L186 180 M214 60 L300 120 M214 180 L300 120" stroke="#fffce1" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#e5c158]">
          Architecture Schematic
        </span>
        <span className="font-mono-tabular text-xs text-[#e5e2d5]">
          {student.project.category}
        </span>
      </div>

      <div className="relative z-10 space-y-2 my-auto py-2">
        <p className="font-mono-tabular text-xs sm:text-sm text-white font-medium">
          {student.project.metrics}
        </p>
        <p className="text-xs sm:text-sm text-[#e5e2d5] line-clamp-2 leading-relaxed">
          {student.project.tagline}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-x-4 gap-y-1 font-mono-tabular text-xs text-[#38bdf8]">
        {student.project.technologies.slice(0, 4).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>
  );
};
