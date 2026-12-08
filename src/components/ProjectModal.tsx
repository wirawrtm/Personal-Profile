import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const isGold =
    project.visualVariant === 'decision-system' || project.visualVariant === 'inventory-opt';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[32px] bg-[#faf9f5] text-[#0b0b0b]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eae7df] bg-[#faf9f5]/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <div className="flex items-center gap-2 text-xs text-[#5c5b56]">
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">/</span>
            <span>{project.company}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous case study"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0b0b0b]/25 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0b0b0b]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next case study"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0b0b0b]/25 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0b0b0b]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail dialog"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-colors hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-[#0b0b0b]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          <div
            className={`overflow-hidden rounded-[24px] ${
              isGold ? 'bg-[#f4b852] text-[#0b0b0b]' : 'bg-[#111111] text-[#faf9f5]'
            }`}
          >
            {!imgFailed ? (
              <img
                src={project.previewImage}
                alt={project.previewAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[210px] flex-col justify-between p-7 md:p-9">
                <span className="font-mono text-xs opacity-75">{project.company}</span>
                <div className="my-5">
                  <p className="font-display text-4xl font-extrabold italic tracking-tight tabular-nums md:text-5xl">
                    {project.kpiValue}
                  </p>
                  <p className="mt-2 text-sm font-medium opacity-85">{project.kpiLabel}</p>
                </div>
                <span className="text-xs opacity-75">{project.frameworks.join(' / ')}</span>
              </div>
            )}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2
                id="modal-project-title"
                className="font-display text-2xl font-extrabold tracking-tight text-[#0b0b0b] md:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#5c5b56]">{project.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#2c2c29] md:text-[15px]">
                {project.summary}
              </p>

              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#f4b852] hover:text-[#0b0b0b]"
                >
                  <span>Visit {project.kpiValue}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="space-y-5 border-t border-[#eae7df] pt-5 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
              <div>
                <p className="text-xs font-medium text-[#5c5b56]">Organization &amp; Role</p>
                <p className="mt-1 text-sm font-semibold text-[#0b0b0b]">{project.company}</p>
                <p className="text-sm text-[#5c5b56]">{project.role}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5c5b56]">Frameworks &amp; Expertise</p>
                <p className="mt-1 font-mono text-xs leading-relaxed text-[#0b0b0b]">
                  {project.frameworks.join(' / ')}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5c5b56]">Key Outcomes</p>
                <ul className="mt-1.5 space-y-1.5 text-sm text-[#2c2c29]">
                  {project.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0b0b0b]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
