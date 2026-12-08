import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '../data/portfolioData';

interface PortfolioSectionProps {
  activeProjectId: string;
  onChangeActiveProject: (projectId: string) => void;
  onOpenProjectModal: (project: PortfolioProject) => void;
}

function SchematicOverlay({
  variant,
  strokeColor,
}: {
  variant: PortfolioProject['visualVariant'];
  strokeColor: string;
}) {
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      preserveAspectRatio="none"
    >
      {variant === 'decision-system' && (
        <>
          <rect x="230" y="28" width="150" height="44" rx="12" stroke={strokeColor} strokeWidth="2" />
          <rect x="260" y="96" width="120" height="44" rx="12" stroke={strokeColor} strokeWidth="2" />
          <circle cx="205" cy="50" r="8" fill={strokeColor} />
          <circle cx="235" cy="118" r="8" fill={strokeColor} />
          <path d="M205 58V118H227" stroke={strokeColor} strokeWidth="2" />
          <path d="M305 72V96" stroke={strokeColor} strokeWidth="2" />
        </>
      )}
      {variant === 'revenue-growth' && (
        <>
          <path
            d="M24 185L115 152L205 128L295 76L390 28"
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="295" cy="76" r="6" fill={strokeColor} />
          <circle cx="390" cy="28" r="8" fill={strokeColor} />
          <line x1="24" y1="185" x2="396" y2="185" stroke={strokeColor} strokeWidth="1.5" />
        </>
      )}
      {variant === 'inventory-opt' && (
        <>
          <rect x="235" y="42" width="28" height="135" rx="6" stroke={strokeColor} strokeWidth="2" />
          <rect x="280" y="84" width="28" height="93" rx="6" stroke={strokeColor} strokeWidth="2" />
          <rect x="325" y="122" width="28" height="55" rx="6" fill={strokeColor} />
          <path d="M235 30L355 110" stroke={strokeColor} strokeWidth="2.5" strokeDasharray="6 6" />
        </>
      )}
      {variant === 'territory-ibp' && (
        <>
          <circle cx="310" cy="105" r="76" stroke={strokeColor} strokeWidth="1.8" />
          <circle cx="310" cy="105" r="46" stroke={strokeColor} strokeWidth="1.8" />
          <circle cx="310" cy="105" r="14" fill={strokeColor} />
          <line x1="210" y1="105" x2="405" y2="105" stroke={strokeColor} strokeWidth="1.5" />
          <line x1="310" y1="18" x2="310" y2="195" stroke={strokeColor} strokeWidth="1.5" />
        </>
      )}
      {variant === 'banking-npl' && (
        <>
          <line
            x1="24"
            y1="95"
            x2="396"
            y2="95"
            stroke={strokeColor}
            strokeWidth="2"
            strokeDasharray="8 6"
          />
          <path
            d="M24 150C90 142 150 130 220 124C290 118 335 128 396 112"
            stroke={strokeColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function getCardTone(variant: PortfolioProject['visualVariant']) {
  const isGold = variant === 'decision-system' || variant === 'inventory-opt';
  const isDark = variant === 'revenue-growth' || variant === 'banking-npl';
  return {
    bgClass: isGold
      ? 'bg-[#f4b852] text-[#0b0b0b]'
      : isDark
        ? 'bg-[#111111] text-[#faf9f5]'
        : 'bg-[#efece4] text-[#0b0b0b]',
    strokeColor: isDark ? '#f4b852' : '#0b0b0b',
  };
}

export function PortfolioSection({
  activeProjectId,
  onChangeActiveProject,
  onOpenProjectModal,
}: PortfolioSectionProps) {
  const filteredProjects = PORTFOLIO_PROJECTS;

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((item) => item.id === activeProjectId),
  );
  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const handleStep = (direction: 'prev' | 'next') => {
    if (filteredProjects.length <= 1) return;
    const offset = direction === 'next' ? 1 : -1;
    const nextIndex = (activeIndex + offset + filteredProjects.length) % filteredProjects.length;
    onChangeActiveProject(filteredProjects[nextIndex].id);
  };

  const activeTone = getCardTone(activeProject.visualVariant);

  return (
    <section id="portfolio" className="border-t border-[#eae7df] py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Header Row */}
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#5c5b56]">
            Portfolio &amp; Initiatives / Measurable Impact
          </p>
          <h2
            className="mt-2 font-display font-extrabold tracking-[-0.04em] text-[#0b0b0b]"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              lineHeight: 0.98,
              textWrap: 'balance',
            }}
          >
            My Project
          </h2>
        </div>

        {/* MASTER-DETAIL SPLIT: Slim Thumbnail Column on the Left, Main Detail Card on the Right */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-7">
          {/* LEFT COLUMN: Compact Vertical Stack of Thumbnail Cards */}
          <div className="flex flex-col justify-between gap-3">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {filteredProjects.map((project, idx) => {
                const isSelected = project.id === activeProject.id;
                const tone = getCardTone(project.visualVariant);

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onChangeActiveProject(project.id)}
                    aria-pressed={isSelected}
                    className={`group flex items-stretch gap-2.5 rounded-[20px] border p-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] ${
                      isSelected
                        ? 'border-[#0b0b0b] bg-white shadow-[0_14px_32px_-16px_rgba(11,11,11,0.22)]'
                        : 'border-[#eae7df] bg-[#faf9f5] hover:border-[#0b0b0b]/40 hover:bg-white'
                    }`}
                  >
                    {/* Compact Thumbnail Visual Swatch */}
                    <div
                      className={`relative flex w-[76px] shrink-0 flex-col justify-between overflow-hidden rounded-[13px] p-2 ${tone.bgClass}`}
                    >
                      <SchematicOverlay
                        variant={project.visualVariant}
                        strokeColor={tone.strokeColor}
                      />

                      <span className="relative z-10 font-mono text-[9px] opacity-75 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <p className="relative z-10 font-display text-[13px] font-extrabold italic tracking-tight leading-none tabular-nums">
                        {project.kpiValue}
                      </p>
                    </div>

                    {/* Thumbnail Metadata & Title */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5 pr-0.5">
                      <div>
                        <p className="truncate text-[10px] text-[#5c5b56]">{project.category}</p>
                        <h4 className="mt-0.5 line-clamp-2 font-display text-[13px] font-bold leading-snug tracking-tight text-[#0b0b0b] group-hover:text-[#d99726]">
                          {project.title}
                        </h4>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between text-[10px]">
                        <span
                          className={
                            isSelected ? 'font-semibold text-[#0b0b0b]' : 'text-[#5c5b56]'
                          }
                        >
                          {isSelected ? 'Viewing' : 'Select'}
                        </span>
                        <ArrowUpRight
                          className={`h-3 w-3 transition-transform duration-150 ${
                            isSelected
                              ? 'text-[#d99726]'
                              : 'text-[#5c5b56] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0b0b0b]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between px-1 pt-1 text-[11px] text-[#5c5b56]">
              <span>Select initiative</span>
              <span className="font-mono tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Main Portfolio Detail Card (Visual Box on Left, Text Details on Right) */}
          <div className="rounded-[36px] border border-[#eae7df] bg-white p-5 md:p-7">
            <div className="grid h-full grid-cols-1 items-stretch gap-6 md:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)] md:gap-7">
              {/* Inner Left: Narrower Visual Showcase Panel with Unclipped Concave Cutout */}
              <div className="relative min-h-[260px] md:min-h-full">
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[26px] p-6 transition-colors duration-200 ${activeTone.bgClass}`}
                >
                  <SchematicOverlay
                    variant={activeProject.visualVariant}
                    strokeColor={activeTone.strokeColor}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] opacity-75">
                    <span className="truncate font-mono">{activeProject.company}</span>
                    <span className="shrink-0 font-mono tabular-nums">{activeProject.year}</span>
                  </div>

                  <div className="relative z-10 my-auto py-6">
                    <p
                      className="font-display font-extrabold italic tracking-[-0.04em] leading-none tabular-nums"
                      style={{ fontSize: 'clamp(2.4rem, 3.4vw, 3.4rem)' }}
                    >
                      {activeProject.kpiValue}
                    </p>
                    <p className="mt-2.5 text-sm font-medium leading-snug opacity-85">
                      {activeProject.kpiLabel}
                    </p>
                  </div>

                  <div className="relative z-10 border-t border-current/15 pt-3 pr-16 text-[11px] leading-relaxed opacity-75">
                    {activeProject.frameworks.join(' / ')}
                  </div>
                </div>

                {/* Unclipped Concave Bottom-Right Cutout Button (Opens Fullscreen Detail View) */}
                <div className="absolute -right-px -bottom-px z-10 flex h-[64px] w-[64px] items-end justify-end rounded-tl-[32px] bg-white pr-0.5 pb-0.5">
                  <button
                    type="button"
                    onClick={() => onOpenProjectModal(activeProject)}
                    aria-label={`Open full view for ${activeProject.title}`}
                    className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                  >
                    <Maximize2 className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
                  </button>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[23px] right-0"
                  >
                    <path d="M24 24 L24 0 A24 24 0 0 1 0 24 Z" fill="#ffffff" />
                  </svg>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 -left-[23px]"
                  >
                    <path d="M24 24 L24 0 A24 24 0 0 1 0 24 Z" fill="#ffffff" />
                  </svg>
                </div>
              </div>

              {/* Inner Right: Comprehensive Detail Text Content */}
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  {/* Title, Subtitle & Summary */}
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0b0b0b] xl:text-[28px]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5c5b56]">
                    {activeProject.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#2c2c29]">
                    {activeProject.summary}
                  </p>

                  {/* Key Outcomes */}
                  <div className="mt-5 border-t border-[#eae7df] pt-4">
                    <p className="text-xs font-semibold text-[#0b0b0b]">Key Outcomes</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#2c2c29]">
                      {activeProject.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d99726]"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer & Prev/Next Stepper */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eae7df] pt-4">
                  <div className="text-xs text-[#5c5b56]">
                    <span className="font-semibold text-[#0b0b0b]">Organization:</span>{' '}
                    {activeProject.company}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.externalUrl && (
                      <a
                        href={activeProject.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0b0b0b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                      >
                        <span>Visit {activeProject.kpiValue}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(activeProject)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0b0b0b]/25 px-4 py-2 text-xs font-semibold text-[#0b0b0b] transition-colors hover:border-[#0b0b0b] hover:bg-[#faf9f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <div className="ml-1 flex items-center gap-1.5 border-l border-[#eae7df] pl-2.5">
                      <button
                        type="button"
                        onClick={() => handleStep('prev')}
                        disabled={filteredProjects.length <= 1}
                        aria-label="Previous portfolio item"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#0b0b0b]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep('next')}
                        disabled={filteredProjects.length <= 1}
                        aria-label="Next portfolio item"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#0b0b0b]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
