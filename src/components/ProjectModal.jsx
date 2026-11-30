import React, { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F7F6F2] dark:bg-[#13151B] text-[#111111] dark:text-[#F3F4F6] border border-black/20 dark:border-white/20 shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10 sticky top-0 bg-[#F7F6F2] dark:bg-[#13151B] z-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D1C] font-semibold">
            CASE STUDY // {project.categoryLabel}
          </span>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 border border-black/15 dark:border-white/15 hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-block px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider bg-[#FF4D1C]/10 text-[#FF4D1C] font-semibold mb-3">
              {project.status}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              {project.title}
            </h3>
            <p className="font-mono text-xs opacity-70 mt-1">{project.subtitle}</p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed opacity-90">{project.summary}</p>

          <div className="p-4 border-l-2 border-[#FF4D1C] bg-black/[0.03] dark:bg-white/[0.03]">
            <div className="font-mono text-[11px] uppercase tracking-wider opacity-60 mb-1">
              Problem Solved
            </div>
            <p className="text-sm font-medium">{project.problem}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider opacity-70 mb-3">
              Engineering & Implementation Notes
            </h4>
            <ul className="space-y-2.5">
              {project.architecture.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#FF4D1C] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider opacity-70 mb-2.5">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 font-mono text-xs border border-black/15 dark:border-white/15"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-black/10 dark:border-white/10">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] dark:bg-white text-[#F7F6F2] dark:text-[#0C0D10] font-mono text-xs uppercase tracking-wider hover:bg-[#FF4D1C] dark:hover:bg-[#FF4D1C] dark:hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" /> Source Code
            </a>
            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-black/20 dark:border-white/20 font-mono text-xs uppercase tracking-wider hover:border-[#FF4D1C] transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
