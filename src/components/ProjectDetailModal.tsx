import React, { useState } from 'react';
import { Student } from '../types';
import {
  Sparkles,
  Github,
  Award,
  User,
  Users,
  Image as ImageIcon,
  CheckCircle2,
  X,
} from 'lucide-react';
import { StudentMonogram } from './StudentMonogram';
import { getCached3DProjectImage, request3DProjectImage } from '../three/showcaseFallback3D';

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

  const teamList = student.project.teamMembers ?? [];
  const hasTeamMembers = teamList.length > 0;
  const fallback3DUrl =
    !aiImages[student.id] && !student.project.imageUrl
      ? (getCached3DProjectImage(student.id) ?? request3DProjectImage(student.id, true))?.dataUrl
      : '';
  const mediaSrc = aiImages[student.id] || student.project.imageUrl || fallback3DUrl || '';
  const hasCitation = Boolean(aiSummaries[student.id] || student.project.aiSummary);
  const hasTech = student.project.technologies.length > 0;
  const hasHonorsOrPlans = student.honors.length > 0 || Boolean(student.futurePlans);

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e100f]/95"
    >
      <div className="relative w-full max-w-3xl rounded-2xl border border-[#38bdf8]/25 bg-[#141716] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-transparent hover:text-[#d4af37] text-[#fffce1] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-6 pr-10">
          <StudentMonogram name={hasTeamMembers ? teamList[0] : student.project.title} size="md" />
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider font-medium mb-1">
              <span className="text-[#e5c158]">
                {student.project.showcaseCategory || student.project.category}
              </span>
              {student.project.status && (
                <>
                  <span className="text-white/30">·</span>
                  <span className="text-[#38bdf8]">{student.project.status}</span>
                </>
              )}
            </div>
            <h3
              id="modal-project-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white"
            >
              {student.project.title}
            </h3>
            {hasTeamMembers ? (
              <p className="text-sm text-[#cbd5e1] mt-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" />
                <span>
                  Team: <span className="text-white font-medium">{student.name}</span>
                </span>
              </p>
            ) : student.rollNumber ? (
              <p className="text-sm text-[#e5e2d5] mt-1">
                Engineered by <span className="text-white font-medium">{student.name}</span>
              </p>
            ) : null}
          </div>
        </div>

        {/* Project Visual or Futuristic Holographic Placeholder */}
        <div className="relative aspect-[16/10] max-h-72 w-full rounded-2xl overflow-hidden mb-3 border border-white/10 bg-[#0e100f]">
          {mediaSrc ? (
            <img
              src={mediaSrc}
              alt={`${student.project.title} visual preview`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex flex-col justify-between p-6"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            >
              <div className="flex items-center justify-between text-xs font-mono-tabular uppercase tracking-[0.2em]">
                <span className="text-[#38bdf8]">
                  {student.project.showcaseCategory || student.project.category} Showcase
                </span>
                {student.project.status && (
                  <span className="text-[#e5c158]">{student.project.status}</span>
                )}
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
                  {student.project.title}
                </p>
                <p className="text-xs text-[#94a3b8]">
                  Holographic placeholder active — use Render AI Visual below to generate artwork.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {student.project.metrics ? (
            <span className="text-xs font-medium text-[#e5c158]">{student.project.metrics}</span>
          ) : (
            <span className="text-xs font-mono-tabular text-[#94a3b8]">
              {student.project.showcaseCategory || student.project.category} Exhibition Record
            </span>
          )}
          <div className="flex items-center gap-2">
            <select
              aria-label="Select AI image resolution"
              value={imageResolution}
              onChange={(e) => setImageResolution(e.target.value as '1K' | '2K' | '4K')}
              className="bg-transparent border border-white/15 text-white text-xs rounded-xl px-3 py-2 cursor-pointer"
            >
              <option value="1K" className="bg-[#0e100f]">
                1K Resolution
              </option>
              <option value="2K" className="bg-[#0e100f]">
                2K Resolution
              </option>
              <option value="4K" className="bg-[#0e100f]">
                4K Resolution
              </option>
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
          <div className="mb-5 p-3.5 rounded-xl border border-[#f0c06d]/30 bg-[#f0c06d]/10 text-xs text-[#f0c06d]">
            {aiError}
          </div>
        )}

        {/* Overview & Optional Verified Details */}
        <div className="space-y-6 mb-8">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5c158] mb-2">
              Project Overview
            </h4>
            <p className="text-[#f5f3e7] text-sm leading-relaxed">
              {student.project.description}
            </p>
          </div>

          {hasTeamMembers && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5c158] mb-2">
                Team Members
              </h4>
              <p className="text-sm text-[#cbd5e1]">
                {teamList.join(' · ')}
              </p>
            </div>
          )}

          {(hasCitation || student.rollNumber) && (
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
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
          )}

          {hasTech && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5c158] mb-2">
                Technology Stack
              </h4>
              <p className="font-mono-tabular text-xs text-[#f5f3e7]">
                {student.project.technologies.join(' · ')}
              </p>
            </div>
          )}

          {hasHonorsOrPlans && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {student.honors.length > 0 && (
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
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
              )}
              {student.futurePlans && (
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-[#e5c158] mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    Post-Graduation Trajectory
                  </h5>
                  <p className="text-xs text-[#f5f3e7] leading-relaxed">
                    {student.futurePlans}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-5 pt-4 border-t border-white/10">
          {student.project.githubUrl && (
            <a
              href={student.project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 bg-transparent text-white hover:text-[#e5c158] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
            >
              <Github className="w-4 h-4" />
              Source Code
            </a>
          )}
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
