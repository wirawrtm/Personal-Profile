import { useLayoutEffect, useRef, useState } from 'react';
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

function buildPortfolioCardPath(w: number, h: number, r: number): string {
  if (w < 160 || h < 180) return '';
  return [
    `M ${r} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    `L ${w} ${h - 85}`,
    `A 24 24 0 0 1 ${w - 24} ${h - 61}`,
    `L ${w - 27} ${h - 61}`,
    `A 34 34 0 0 0 ${w - 61} ${h - 27}`,
    `L ${w - 61} ${h - 24}`,
    `A 24 24 0 0 1 ${w - 85} ${h}`,
    `L ${r} ${h}`,
    `A ${r} ${r} 0 0 1 0 ${h - r}`,
    `L 0 ${r}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    'Z',
  ].join(' ');
}

export function PortfolioSection({
  activeProjectId,
  onChangeActiveProject,
  onOpenProjectModal,
}: PortfolioSectionProps) {
  const filteredProjects = PORTFOLIO_PROJECTS;
  const clippedRef = useRef<HTMLDivElement>(null);
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 });

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((item) => item.id === activeProjectId),
  );
  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  useLayoutEffect(() => {
    const el = clippedRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const width = Number(rect.width.toFixed(2));
      const height = Number(rect.height.toFixed(2));
      setCardSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    window.addEventListener('resize', updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, [activeProject.id, activeProject.cardImage]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (filteredProjects.length <= 1) return;
    const offset = direction === 'next' ? 1 : -1;
    const nextIndex = (activeIndex + offset + filteredProjects.length) % filteredProjects.length;
    onChangeActiveProject(filteredProjects[nextIndex].id);
  };

  const activeTone = getCardTone(activeProject.visualVariant);
  const cardClipPath = buildPortfolioCardPath(
    cardSize.width,
    cardSize.height,
    activeProject.cardImage ? 36 : 26,
  );

  return (
    <section id="portfolio" className="border-t border-[#eae7df] py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Header Row */}
        <div className="max-w-xl">
          <h2
            className="font-display font-extrabold tracking-[-0.04em] text-[#0b0b0b]"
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
          {/* LEFT COLUMN: Icon-only Horizontal Row on Mobile, Full Vertical Stack on Desktop */}
          <div className="flex flex-col justify-between gap-3">
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 lg:grid-cols-1 lg:gap-2.5">
              {filteredProjects.map((project, idx) => {
                const isSelected = project.id === activeProject.id;
                const tone = getCardTone(project.visualVariant);

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onChangeActiveProject(project.id)}
                    aria-pressed={isSelected}
                    aria-label={project.title}
                    className={`group flex aspect-square items-center justify-center rounded-[14px] border p-1 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] sm:rounded-[16px] sm:p-1.5 lg:aspect-auto lg:items-stretch lg:justify-start lg:gap-2.5 lg:rounded-[20px] lg:p-2 ${
                      isSelected
                        ? 'border-[#0b0b0b] bg-white shadow-[0_14px_32px_-16px_rgba(11,11,11,0.22)]'
                        : 'border-[#eae7df] bg-[#faf9f5] hover:border-[#0b0b0b]/40 hover:bg-white'
                    }`}
                  >
                    {/* Compact Thumbnail Visual Swatch */}
                    {project.thumbnailIcon ? (
                      <div className="flex h-full w-full items-center justify-center lg:min-h-[76px] lg:w-[76px] lg:shrink-0">
                        <div
                          className={`relative flex aspect-square h-full max-h-11 w-full max-w-11 items-center justify-center overflow-hidden rounded-full border sm:max-h-12 sm:max-w-12 lg:h-[72px] lg:max-h-none lg:w-[72px] lg:max-w-none ${
                            project.thumbnailDarkBg
                              ? 'border-[#0b0b0b] bg-[#0b0b0b]'
                              : 'border-[#141414]/35 bg-transparent'
                          }`}
                        >
                          <img
                            src={project.thumbnailIcon}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="h-[74%] w-[74%] object-contain"
                          />
                        </div>
                      </div>
                    ) : project.cardImage ? (
                      <div className="relative h-full w-full overflow-hidden rounded-[11px] border border-[#eae7df] bg-[#eef2f7] lg:min-h-[72px] lg:w-[76px] lg:shrink-0 lg:rounded-[13px]">
                        <img
                          src={project.cardImage}
                          alt={project.previewAlt}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 h-full w-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[11px] p-1.5 lg:h-auto lg:w-[76px] lg:shrink-0 lg:rounded-[13px] lg:p-2 ${tone.bgClass}`}
                      >
                        <SchematicOverlay
                          variant={project.visualVariant}
                          strokeColor={tone.strokeColor}
                        />

                        <span className="relative z-10 font-mono text-[8px] opacity-75 tabular-nums lg:text-[9px]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <p className="relative z-10 font-display text-[9px] font-extrabold italic tracking-tight leading-none tabular-nums sm:text-[12px] lg:text-[13px]">
                          {project.kpiValue}
                        </p>
                      </div>
                    )}

                    {/* Thumbnail Metadata & Title (Desktop only) */}
                    <div className="hidden min-w-0 flex-1 flex-col justify-between py-0.5 pr-0.5 lg:flex">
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
            <h3 className="mb-4 font-display text-2xl font-extrabold tracking-tight text-[#0b0b0b] md:hidden">
              {activeProject.title}
            </h3>
            <div className="grid grid-cols-1 items-stretch gap-6 md:h-full md:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)] md:gap-7">
              {/* Inner Left: Narrower Visual Showcase Panel with True Transparent Concave Cutout */}
              <div
                className={`relative flex w-full flex-col ${
                  activeProject.cardImage
                    ? 'h-[430px] md:h-full md:min-h-[490px]'
                    : 'min-h-[260px] md:h-full md:min-h-[490px]'
                }`}
              >
                <div
                  className={
                    activeProject.cardImage
                      ? 'flex w-full flex-1 flex-col [filter:drop-shadow(0_26px_46px_rgba(11,11,11,0.34))_drop-shadow(0_8px_18px_rgba(11,11,11,0.16))]'
                      : 'flex w-full flex-1 flex-col'
                  }
                >
                  {activeProject.cardImage ? (
                    <div
                      ref={clippedRef}
                      style={cardClipPath ? { clipPath: `path("${cardClipPath}")` } : undefined}
                      className={`relative w-full flex-1 overflow-hidden bg-[#eef2f7] ${
                        cardClipPath ? '' : 'rounded-[36px]'
                      }`}
                    >
                      <img
                        src={activeProject.cardImage}
                        alt={activeProject.previewAlt}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                      {cardClipPath && (
                        <svg
                          viewBox={`0 0 ${cardSize.width} ${cardSize.height}`}
                          preserveAspectRatio="none"
                          fill="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                        >
                          <path d={cardClipPath} stroke="#D0e4fe" strokeWidth="4" />
                        </svg>
                      )}
                    </div>
                  ) : (
                    <div
                      ref={clippedRef}
                      style={cardClipPath ? { clipPath: `path("${cardClipPath}")` } : undefined}
                      className={`relative flex w-full flex-1 flex-col justify-between overflow-hidden p-6 transition-colors duration-200 ${
                        cardClipPath ? '' : 'rounded-[26px]'
                      } ${activeTone.bgClass}`}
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
                    </div>
                  )}
                </div>

                {/* Transparent Concave Bottom-Right Cutout Button (Opens Fullscreen Detail View) */}
                <div className="absolute right-0 bottom-0 z-10 flex h-[60px] w-[60px] items-end justify-end pr-0.5 pb-0.5">
                  <button
                    type="button"
                    onClick={() => onOpenProjectModal(activeProject)}
                    aria-label={`Open full view for ${activeProject.title}`}
                    className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                  >
                    <Maximize2 className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Inner Right: Comprehensive Detail Text Content */}
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  {/* Title, Subtitle & Summary */}
                  <h3 className="hidden font-display text-2xl font-extrabold tracking-tight text-[#0b0b0b] md:block xl:text-[28px]">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm font-medium text-[#5c5b56] md:mt-1">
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
                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#eae7df] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.externalUrl && (
                      <a
                        href={activeProject.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0b0b0b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                      >
                        <span>Visit Webapp</span>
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
