import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, X } from 'lucide-react';
import { CONTACT_INFO, type PortfolioProject } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [tabletImgFailed, setTabletImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setTabletImgFailed(false);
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
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#eae7df] bg-[#faf9f5]/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <a
            href={project.externalUrl ?? CONTACT_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Website"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0b0b0b] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Website</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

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
          <div className="overflow-hidden rounded-[24px] border border-[#eae7df] bg-gradient-to-br from-[#ece8df] via-[#dfdbd0] to-[#c4bfb3] px-5 py-7 sm:px-8 sm:py-9">
            <p className="mb-5 text-center font-display text-[11px] font-bold tracking-[0.22em] text-white uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)] sm:mb-6 sm:text-xs">
              Mobile &amp; Tablet Showcase
            </p>

            <div className="mx-auto flex w-full max-w-[710px] flex-col items-center justify-center gap-5 sm:flex-row sm:items-stretch sm:gap-5">
              {/* LEFT: Phone View */}
              <div
                className={`relative aspect-[1179/2433] w-[170px] shrink-0 overflow-hidden rounded-[20px] bg-white shadow-[0_22px_42px_-12px_rgba(11,11,11,0.38)] ring-1 ring-black/10 ${
                  project.tabletImage ? 'sm:w-[21.6%]' : 'sm:w-[26.2%]'
                }`}
              >
                {project.cardImage && !imgFailed ? (
                  <img
                    src={project.cardImage}
                    alt={project.previewAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="block h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between p-4 ${
                      isGold ? 'bg-[#f4b852] text-[#0b0b0b]' : 'bg-[#111111] text-[#faf9f5]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-mono opacity-70">
                      <span>9:41</span>
                      <span>{project.year.split(' ')[0]}</span>
                    </div>
                    <div className="my-auto">
                      <p className="text-[9px] font-medium uppercase tracking-wider opacity-70">
                        {project.category}
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold italic tracking-tight leading-none tabular-nums">
                        {project.kpiValue}
                      </p>
                      <p className="mt-2 text-[11px] font-medium leading-snug opacity-85">
                        {project.kpiLabel}
                      </p>
                    </div>
                    <div className="mx-auto h-1 w-14 rounded-full bg-current opacity-25" />
                  </div>
                )}
              </div>

              {/* RIGHT: iPad / Tablet View */}
              <div
                className={`relative w-full overflow-hidden rounded-[20px] bg-white shadow-[0_22px_42px_-12px_rgba(11,11,11,0.38)] ring-1 ring-black/10 sm:flex-1 ${
                  project.tabletImage ? 'aspect-[2266/1317]' : 'aspect-[4/3]'
                }`}
              >
                {project.tabletImage && !tabletImgFailed ? (
                  <img
                    src={project.tabletImage}
                    alt={`${project.title} tablet executive overview screenshot`}
                    referrerPolicy="no-referrer"
                    onError={() => setTabletImgFailed(true)}
                    className="block h-full w-full object-cover object-top"
                  />
                ) : project.id === 'app-decision-systems' ? (
                  <div className="flex h-full w-full flex-col justify-between bg-[#f6f8fc] p-3 text-[#0f172a] sm:p-4">
                    {/* Top iPad RADAR Header */}
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#38bdf8] text-white shadow-xs">
                        <span className="font-display text-[11px] font-extrabold tracking-tight">
                          RADAR
                        </span>
                      </div>
                      <div className="flex h-9 flex-1 items-center justify-between rounded-xl bg-gradient-to-r from-[#2563eb] via-[#2b7bf4] to-[#38bdf8] px-3 text-white shadow-xs">
                        <div>
                          <p className="text-[8px] font-medium opacity-80">SELAMAT SORE,</p>
                          <p className="text-[11px] font-bold leading-tight">
                            Aditya Wiratama{' '}
                            <span className="font-normal opacity-85">
                              · Business Analyst · Head Office
                            </span>
                          </p>
                        </div>
                        <span className="hidden rounded-full bg-white/15 px-2 py-0.5 font-mono text-[8px] sm:inline-block">
                          vilab.app
                        </span>
                      </div>
                    </div>

                    {/* Section Title + Tablet Filter Pills */}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="font-display text-xs font-extrabold tracking-tight text-[#0f172a] sm:text-sm">
                        POG <span className="text-[#2563eb]">Analytics</span>
                      </p>
                      <div className="flex items-center gap-1.5 text-[8px] font-semibold text-[#475569]">
                        <span className="rounded-full bg-white px-2 py-0.5 shadow-2xs ring-1 ring-slate-200">
                          Hybrid
                        </span>
                        <span className="rounded-full bg-white px-2 py-0.5 shadow-2xs ring-1 ring-slate-200">
                          Channel
                        </span>
                        <span className="rounded-full bg-white px-2 py-0.5 shadow-2xs ring-1 ring-slate-200">
                          Crop: All
                        </span>
                      </div>
                    </div>

                    {/* Main Blue Grand Total & Analytics Panel */}
                    <div className="mt-2 flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-br from-[#1d4ed8] via-[#2563eb] to-[#38bdf8] p-3 text-white sm:p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[9px] font-semibold tracking-wider uppercase opacity-80">
                            Grand Total
                          </p>
                          <div className="mt-1 flex flex-wrap gap-1.5 text-[8px]">
                            <span className="rounded-md bg-white/15 px-1.5 py-0.5">
                              Opening <strong>0</strong>
                            </span>
                            <span className="rounded-md bg-white/15 px-1.5 py-0.5">
                              End Inv <strong>36,9</strong>
                            </span>
                            <span className="rounded-md bg-white/15 px-1.5 py-0.5">
                              Stock In <strong>58,1</strong>
                            </span>
                            <span className="rounded-md bg-white/15 px-1.5 py-0.5">
                              Idle <strong>28,6</strong>
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-lg font-extrabold leading-none tabular-nums sm:text-xl">
                            21,2
                          </p>
                          <p className="mt-0.5 text-[8px] font-semibold opacity-80">POG (MT)</p>
                        </div>
                      </div>

                      <div className="mt-2.5 grid grid-cols-2 gap-3 border-t border-white/15 pt-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-[3.5px] border-white/25 text-center">
                            <span className="text-[10px] font-extrabold leading-none">0%</span>
                            <span className="text-[6px] opacity-75">VISIT</span>
                          </div>
                          <div className="text-[8px] leading-snug opacity-90">
                            <p className="font-semibold uppercase tracking-wide opacity-80">
                              Kunjungan
                            </p>
                            <p className="mt-0.5">2 dari 1311 Partner</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-[3.5px] border-white border-t-sky-300 text-center">
                            <span className="text-[10px] font-extrabold leading-none">1337</span>
                            <span className="text-[6px] opacity-75">PARTNER</span>
                          </div>
                          <div className="space-y-0.5 text-[8px] leading-tight">
                            <p>Distributor: 76 (6%)</p>
                            <p>R1: 702 (53%)</p>
                            <p>R2: 559 (42%)</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom iPad Nav Pill */}
                    <div className="mt-2 flex items-center justify-between rounded-xl bg-white px-3 py-1.5 text-[7px] font-semibold tracking-wide text-[#64748b] uppercase shadow-2xs ring-1 ring-slate-200/80">
                      <span>Direktur</span>
                      <span>Overview</span>
                      <span>Partner</span>
                      <span>Stock</span>
                      <span className="rounded-md bg-[#eff6ff] px-1.5 py-0.5 text-[#2563eb]">
                        POG
                      </span>
                      <span>Weekly</span>
                      <span>Database</span>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between p-5 ${
                      isGold ? 'bg-[#f4b852] text-[#0b0b0b]' : 'bg-[#111111] text-[#faf9f5]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
                      <span>{project.company}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="grid grid-cols-12 items-center gap-4 my-auto">
                      <div className="col-span-5">
                        <p className="font-display text-3xl font-extrabold italic tracking-tight leading-none tabular-nums sm:text-4xl">
                          {project.kpiValue}
                        </p>
                        <p className="mt-2 text-xs font-medium leading-snug opacity-85">
                          {project.kpiLabel}
                        </p>
                      </div>
                      <div className="col-span-7 space-y-2 border-l border-current/15 pl-4">
                        <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70">
                          Key Outcomes
                        </p>
                        {project.outcomes.slice(0, 3).map((outcome) => (
                          <p key={outcome} className="text-[11px] leading-snug opacity-90">
                            • {outcome}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-current/15 pt-2.5 text-[10px] opacity-70">
                      <span>{project.frameworks.join(' / ')}</span>
                      <span className="font-mono">iPadOS View</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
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
            </div>

            <div className="space-y-5 border-t border-[#eae7df] pt-5 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
              <div>
                <p className="text-xs font-medium text-[#5c5b56]">Organization &amp; Role</p>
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
