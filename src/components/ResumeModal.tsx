import { useEffect } from 'react';
import { Award, BookOpen, Briefcase, ExternalLink, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <button
        type="button"
        aria-label="Close resume dialog"
        onClick={onClose}
        className="fixed inset-0 bg-black/80"
      />

      <div className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0b0b12] p-6 text-zinc-100 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium text-rose-400">
              {PROFILE.location} · {PROFILE.email}
            </p>
            <h2
              id="resume-modal-title"
              className="font-display mt-1 text-2xl font-semibold text-white"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">{PROFILE.role}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Experience */}
        <div className="mt-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <Briefcase className="h-3.5 w-3.5 text-rose-400" />
            <span>Experience</span>
          </div>
          <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-white">
                {PROFILE.experience.role} — {PROFILE.experience.company}
              </h3>
              <span className="font-mono-tabular text-xs text-zinc-400">
                {PROFILE.experience.period} · {PROFILE.experience.mode}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {PROFILE.experience.summary}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {PROFILE.experience.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 rounded-full bg-rose-400 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="mt-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            <BookOpen className="h-3.5 w-3.5 text-rose-400" />
            <span>Education</span>
          </div>
          <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-white">
                {PROFILE.education.degree}
              </h3>
              <span className="font-mono-tabular text-xs text-zinc-400">
                {PROFILE.education.period} · CGPA {PROFILE.education.cgpa}
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">{PROFILE.education.institution}</p>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
              Coursework: {PROFILE.education.coursework.join(' · ')}
            </p>
          </div>
        </div>

        {/* Certifications & Projects Summary */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Award className="h-3.5 w-3.5 text-rose-400" />
              <span>Certifications</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-200">
              {PROFILE.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Shipped Projects
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-200">
              {PROJECTS.map((proj) => (
                <li key={proj.id} className="flex items-center justify-between gap-2">
                  <span>{proj.title}</span>
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
