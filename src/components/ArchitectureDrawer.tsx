import { useEffect } from 'react';
import { ArrowDown, ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ArchitectureDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ArchitectureDrawer({ project, onClose }: ArchitectureDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close architecture drawer"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#0b0b12] p-6 text-zinc-100 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono-tabular text-xs text-rose-400">
              {project.year} · {project.role}
            </p>
            <h2
              id="drawer-project-title"
              className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-white"
            >
              {project.title}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-zinc-300">{project.summary}</p>

        {/* System Architecture Layers */}
        <div className="mt-7">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            System Architecture
          </h3>

          <div className="mt-3 space-y-2.5">
            {project.architecture.map((layer, idx) => (
              <div key={layer.layer}>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white">
                      <span className="font-mono-tabular mr-2 text-xs text-rose-400">
                        0{idx + 1}
                      </span>
                      {layer.layer}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {layer.components.join(' · ')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {layer.responsibility}
                  </p>
                </div>
                {idx < project.architecture.length - 1 && (
                  <div className="flex justify-center py-1 text-zinc-600" aria-hidden="true">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-7 border-t border-white/10 pt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Engineering Highlights
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-300">
            {project.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 rounded-full bg-rose-400 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Full Stack List */}
        <div className="mt-7 border-t border-white/10 pt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Technologies Used
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-200">
            {project.stack.join(' · ')}
          </p>
        </div>

        {/* External Links */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-100 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>View Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-rose-600" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white hover:border-white/30 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-rose-400" />
              <span>Open Live App</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
