import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_METRICS,
  HERO_PORTRAIT_URL,
} from '../data/portfolioData';

const WHATSAPP_URL = `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, '').replace(/^0/, '62')}`;

const RADAR_ICON_URL = '/assets/optimized/radar-icon.webp';
const WEEKLY_ICON_URL = '/assets/optimized/weekly-icon.webp';

const DIRECT_CIRCLES: {
  code: string;
  label: string;
  href: string;
  external: boolean;
  download: boolean;
  iconUrl?: string;
  darkBg?: boolean;
}[] = [
  {
    code: 'in',
    label: 'Aditya Wiratama on LinkedIn',
    href: CONTACT_INFO.linkedinUrl,
    external: true,
    download: false,
  },
  {
    code: 'radarfire',
    label: 'Open Radar Fire v5 (radarfirev5.vilab.app)',
    href: 'https://radarfirev5.vilab.app',
    external: true,
    download: false,
    iconUrl: RADAR_ICON_URL,
    darkBg: true,
  },
  {
    code: 'weekly-monitoring',
    label: 'Open Weekly Monitoring (vgweekly.vilab.app)',
    href: 'https://vgweekly.vilab.app',
    external: true,
    download: false,
    iconUrl: WEEKLY_ICON_URL,
  },
];

function buildHeroCardPath(w: number, h: number): string {
  if (w < 260 || h < 340) return '';
  return [
    `M 42 0`,
    `L ${w - 120} 0`,
    `A 32 32 0 0 1 ${w - 88} 32`,
    `L ${w - 88} 44`,
    `A 44 44 0 0 0 ${w - 44} 88`,
    `L ${w - 32} 88`,
    `A 32 32 0 0 1 ${w} 120`,
    `L ${w} ${h - 42}`,
    `A 42 42 0 0 1 ${w - 42} ${h}`,
    `L 110 ${h}`,
    `A 32 32 0 0 1 78 ${h - 32}`,
    `L 78 ${h - 182}`,
    `A 40 40 0 0 0 38 ${h - 222}`,
    `L 32 ${h - 222}`,
    `A 32 32 0 0 1 0 ${h - 254}`,
    `L 0 42`,
    `A 42 42 0 0 1 42 0`,
    `Z`,
  ].join(' ');
}

export function HeroSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const clipId = useId();
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      setCardSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cardClipPath = buildHeroCardPath(cardSize.width, cardSize.height);

  return (
    <section id="home" className="pb-14 pt-6 md:pb-20 md:pt-10">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-8 lg:gap-y-0">
          {/* TOP-LEFT (and Mobile Block 1): Flush-right Swiss display typography + CV positioning + circular links */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pr-4">
            <div className="pt-1 md:pt-2">
              <h1
                className="font-display font-extrabold tracking-[-0.055em] text-[#0b0b0b]"
                style={{
                  fontSize: 'clamp(3.6rem, 8.6vw, 7.6rem)',
                  lineHeight: 0.86,
                }}
              >
                <span className="block text-right">aditya</span>
                <span className="block text-right">wiratama</span>
              </h1>

              {/* Right-aligned professional positioning intro */}
              <p className="mt-7 ml-auto max-w-[540px] text-right text-[14px] leading-[1.48] text-[#1a1a1a] md:mt-9 md:text-[15px]">
                <strong className="mb-1.5 block text-[18px] leading-[1.3] font-bold text-[#0b0b0b] [text-wrap:balance]">
                  Business Analyst — Commercial &amp; Business Controller.
                </strong>
                Bridging market demand with supply chain execution through structured demand
                planning and custom decision systems.
              </p>
            </div>

            {/* Touching circular direct buttons + extending faint hairline + My WhatsApp & My Project buttons */}
            <div className="mt-8 flex flex-col-reverse items-center gap-3 sm:flex-row sm:flex-nowrap sm:justify-start md:mt-10 lg:mt-12">
              <div
                className="flex shrink-0 items-center -space-x-px"
                role="group"
                aria-label="Direct Links for Aditya Wiratama"
              >
                {DIRECT_CIRCLES.map((item) => (
                  <a
                    key={item.code}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    download={item.download ? 'CV-Aditya-Wiratama.pdf' : undefined}
                    aria-label={item.label}
                    className={`group inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#141414] text-[12px] font-medium transition-colors duration-150 hover:z-10 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] ${
                      item.darkBg
                        ? 'bg-[#0b0b0b] text-white hover:bg-[#1f1f1d]'
                        : 'bg-[#faf9f5] text-[#111111] hover:bg-[#0b0b0b] hover:text-white'
                    }`}
                  >
                    {item.iconUrl ? (
                      <img
                        src={item.iconUrl}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      item.code
                    )}
                  </a>
                ))}
              </div>
              <div className="hidden h-px min-w-3 flex-1 bg-[#eae7df] sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2 sm:gap-2.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Aditya Wiratama on WhatsApp"
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0b0b0b] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] sm:px-5"
                >
                  <span>My WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                </a>
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    const target = document.getElementById('portfolio');
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0b0b0b] px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] sm:px-5"
                >
                  <span>My Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN on Desktop / Block 2 on Mobile (right after in, app, mail, cv): Signature Sculptural Golden-Amber Card */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
            <div
              ref={cardRef}
              className="relative h-full min-h-[430px] w-full sm:min-h-[520px] lg:min-h-[580px]"
            >
              {cardClipPath && (
                <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
                  <defs>
                    <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                      <path d={cardClipPath} />
                    </clipPath>
                  </defs>
                </svg>
              )}

              {/* Warm contoured ambient glow around the cut golden silhouette */}
              <div className="h-full w-full [filter:drop-shadow(0_28px_42px_rgba(244,184,82,0.38))]">
                {/* Main golden card with transparent concave cutouts */}
                <div
                  style={cardClipPath ? { clipPath: `url(#${clipId})` } : undefined}
                  className="relative h-full w-full overflow-hidden rounded-[42px] bg-gradient-to-b from-[#fcc731] via-[#fec936] to-[#fcc42d]"
                >
                  <img
                    src={HERO_PORTRAIT_URL}
                    alt="Aditya Wiratama — Business Analyst & Commercial Controller"
                    referrerPolicy="no-referrer"
                    className="h-full w-full translate-x-[10%] object-cover object-right-top [mask-image:linear-gradient(to_right,transparent_0%,black_14%)] sm:translate-x-[5%]"
                  />

                  {/* Delicate white cursive signature in upper-left space */}
                  <svg
                    viewBox="0 0 240 110"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-6 left-7 h-20 w-44 opacity-95 drop-shadow-xs sm:top-8 sm:left-9 sm:h-24 sm:w-52"
                  >
                    <path
                      d="M32 78L58 24L72 76M40 58H74"
                      stroke="#FFFFFF"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M84 66C92 48 106 46 108 62C110 74 124 44 134 62C142 74 156 50 168 62C178 72 192 54 214 60"
                      stroke="#FFFFFF"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M28 84L188 74"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </div>
              </div>

              {/* TOP-RIGHT TRANSPARENT CUTOUT DOCK + BLACK LINKEDIN BUTTON */}
              <div className="absolute top-0 right-0 z-10 flex h-[88px] w-[88px] items-start justify-end pt-0.5 pr-0.5">
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Aditya Wiratama on LinkedIn"
                  className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-7 w-7"
                  >
                    <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.5 9.75h2.88V19H5.5V9.75Zm4.66 0h2.76v1.26h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.45 1.92 3.45 4.41V19h-2.88v-4.5c0-1.07-.02-2.45-1.5-2.45-1.5 0-1.73 1.17-1.73 2.38V19h-2.88V9.75Z" />
                  </svg>
                </a>
              </div>

              {/* BOTTOM-LEFT TRANSPARENT CONCAVE CUTOUT DOCK + WHATSAPP, GMAIL & PORTFOLIO ARROW CIRCLES */}
              <div className="absolute bottom-0 left-0 z-10 flex h-[222px] w-[78px] flex-col items-start justify-end gap-2.5 pt-3 pr-3 pb-0.5 pl-0.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Aditya Wiratama on WhatsApp"
                  className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#f4b852] text-[#0b0b0b] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-7 w-7"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.25.7-1.44 1.33-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
                  </svg>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  aria-label={`Send email via Gmail to ${CONTACT_INFO.email}`}
                  className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#0b0b0b]/15 bg-[#f2f0e9] text-[#0b0b0b] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-6 w-6"
                  >
                    <path d="M2 6.5C2 5.12 3.12 4 4.5 4h.8L12 9.1 18.7 4h.8C20.88 4 22 5.12 22 6.5V18.5C22 19.33 21.33 20 20.5 20H17.8V10.6L12 15L6.2 10.6V20H3.5C2.67 20 2 19.33 2 18.5V6.5Z" />
                  </svg>
                </a>

                <a
                  href="#portfolio"
                  aria-label="Explore all portfolio case studies"
                  className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                >
                  <ArrowUpRight className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* BOTTOM-LEFT on Desktop / Block 3 on Mobile (below the portrait card): Two-column bold italic metrics */}
          <div className="grid grid-cols-2 gap-6 sm:gap-10 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:mt-12 lg:pr-4">
            {HERO_METRICS.map((metric) => (
              <div key={`${metric.prefix}${metric.value}`} className="text-right">
                <p
                  className="font-display font-extrabold italic tracking-[-0.04em] text-[#0b0b0b] tabular-nums"
                  style={{
                    fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)',
                    lineHeight: 1,
                  }}
                >
                  <sup className="mr-0.5 text-[0.55em] font-extrabold align-[0.42em]">
                    {metric.prefix}
                  </sup>
                  {metric.value}
                </p>
                <p className="mt-2.5 ml-auto max-w-[245px] text-[12px] leading-[1.42] text-[#262624] sm:text-[13px]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
