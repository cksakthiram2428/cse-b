import React, { useState } from 'react';
import { Student } from '../types';
import {
  Sparkles,
  Github,
  Award,
  User,
  Image as ImageIcon,
  CheckCircle2,
  X,
} from 'lucide-react';
import { StudentMonogram } from './StudentMonogram';

interface ProjectDetailModalProps {
  student: Student | null;
  onClose: () => void;
  aiSummaries: Record<string, string>;
  aiImages: Record<string, string>;
  onSaveAiSummary: (studentId: string, summary: string) => void;
  onSaveAiImage: (studentId: string, imageUrl: string) => void;
  onTrackEvent?: (eventType: 'aiGenerate') => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  student,
  onClose,
  aiSummaries,
  aiImages,
  onSaveAiSummary,
  onSaveAiImage,
  onTrackEvent,
}) => {
  const [loadingSummary, setLoadingSummary] = useState<string | null>(null);
  const [generatingImage, setGeneratingImage] = useState<string | null>(null);
  const [imageResolution, setImageResolution] = useState<'1K' | '2K' | '4K'>('1K');
  const [aiError, setAiError] = useState<string | null>(null);

  if (!student) return null;

  const handleGenerateAiSummary = async () => {
    setLoadingSummary(student.id);
    setAiError(null);
    try {
      const res = await fetch('/api/gemini/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectTitle: student.project.title,
          studentName: student.name,
          description: student.project.description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Could not generate citation.');
        return;
      }
      if (data.summary) {
        onTrackEvent?.('aiGenerate');
        onSaveAiSummary(student.id, data.summary);
      }
    } catch {
      setAiError('Network error while contacting Gemini citation endpoint.');
    } finally {
      setLoadingSummary(null);
    }
  };

  const handleGenerateAiImage = async () => {
    setGeneratingImage(student.id);
    setAiError(null);
    try {
      const res = await fetch('/api/gemini/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `High-precision architectural 3D scientific render for student capstone project: ${student.project.title} - ${student.project.tagline}. Brushed champagne gold and smoked glass materials on deep matte obsidian background, museum lighting.`,
          resolution: imageResolution,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Could not generate project visualization.');
        return;
      }
      if (data.imageUrl) {
        onTrackEvent?.('aiGenerate');
        onSaveAiImage(student.id, data.imageUrl);
      }
    } catch {
      setAiError('Network error while contacting Gemini image endpoint.');
    } finally {
      setGeneratingImage(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e100f]"
    >
      <div className="relative w-full max-w-3xl liquid-glass-elevated p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-transparent hover:text-[#d4af37] text-[#fffce1] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4 mb-6 pr-10">
          <StudentMonogram name={student.name} size="md" />
          <div>
            <div className="text-xs uppercase tracking-wider text-[#d4af37] font-medium mb-1">
              {student.project.category}
            </div>
              <h3 id="modal-project-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
                {student.project.title}
              </h3>
              <p className="text-sm text-[#e5e2d5]">
                Engineered by <span className="text-white font-medium">{student.name}</span>
              </p>
            </div>
          </div>

        {/* Project Image & Gemini 1K/2K/4K Image Generator */}
        <div className="relative aspect-[16/10] max-h-72 w-full rounded-2xl overflow-hidden mb-3 bg-transparent">
          <img
            src={aiImages[student.id] || student.project.imageUrl}
            alt={`${student.project.title} visual preview`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#e5c158]">
            {student.project.metrics}
          </span>
          <div className="flex items-center gap-2">
            <select
              aria-label="Select AI image resolution"
              value={imageResolution}
              onChange={(e) => setImageResolution(e.target.value as '1K' | '2K' | '4K')}
              className="bg-transparent text-white text-xs rounded-xl px-3 py-2 cursor-pointer"
            >
              <option value="1K" className="bg-[#0e100f]">1K Resolution</option>
              <option value="2K" className="bg-[#0e100f]">2K Resolution</option>
              <option value="4K" className="bg-[#0e100f]">4K Resolution</option>
            </select>
            <button
              onClick={handleGenerateAiImage}
              disabled={generatingImage === student.id}
              className="px-4 py-2 rounded-xl bg-[#d4af37] hover:bg-[#fffce1] text-[#0e100f] font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              {generatingImage === student.id ? 'Rendering...' : 'Render AI Visual'}
            </button>
          </div>
        </div>

        {aiError && (
          <div className="mb-5 p-3.5 rounded-xl bg-transparent text-xs text-[#f0c06d]">
            {aiError}
          </div>
        )}

        {/* Description & AI Citation */}
        <div className="space-y-6 mb-8">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5c158] mb-2">
              Project Overview
            </h4>
            <p className="text-[#f5f3e7] text-sm leading-relaxed">
              {student.project.description}
            </p>
          </div>

          <div className="p-5 rounded-2xl liquid-glass-subtle">
            <div className="flex items-center justify-between gap-4 mb-2">
              <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                Convocation Honor Citation
              </div>
              <button
                onClick={handleGenerateAiSummary}
                disabled={loadingSummary === student.id}
                className="text-xs text-[#e5c158] hover:text-white underline font-medium cursor-pointer"
              >
                {loadingSummary === student.id ? 'Generating...' : 'Regenerate Citation'}
              </button>
            </div>
            <p className="text-sm text-white italic leading-relaxed">
              "{aiSummaries[student.id] || student.project.aiSummary}"
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5c158] mb-2">
              Technology Stack
            </h4>
            <p className="font-mono-tabular text-xs text-[#f5f3e7]">
              {student.project.technologies.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl liquid-glass-subtle">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#e5c158] mb-2 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Academic Honors
              </h5>
              <ul className="text-xs text-[#f5f3e7] space-y-1.5">
                {student.honors.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#e5c158] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl liquid-glass-subtle">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#e5c158] mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Post-Graduation Trajectory
              </h5>
              <p className="text-xs text-[#f5f3e7] leading-relaxed">
                {student.futurePlans}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-5 pt-4">
          <a
            href={student.project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 bg-transparent text-white hover:text-[#e5c158] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            <Github className="w-4 h-4" />
            Source Code
          </a>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-sm bg-[#e5c158] hover:bg-white text-[#0e100f] font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
