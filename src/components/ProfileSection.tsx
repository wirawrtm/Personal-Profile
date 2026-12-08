import { ArrowUpRight, Download } from 'lucide-react';
import {
  CONTACT_INFO,
  CORE_EXPERTISE,
  CV_PDF_URL,
  SKILL_GROUPS,
} from '../data/portfolioData';

export function ProfileSection() {
  return (
    <section id="about" className="border-t border-[#eae7df] py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Monograph Card echoing the sculptural concave cutout motif */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 min-h-[420px]">
              <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[36px] bg-[#111111] p-7 text-[#faf9f5] md:p-9">
                <div>
                  <p className="font-mono text-xs text-[#f4b852]">
                    EXECUTIVE OVERVIEW / CV
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white">
                    {CONTACT_INFO.fullName}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/75">{CONTACT_INFO.title}</p>
                </div>

                {/* Key verified CV figures in bold italic Archivo */}
                <div className="my-8 grid grid-cols-2 gap-6 border-y border-white/12 py-6">
                  <div>
                    <p className="font-display text-3xl font-extrabold italic text-[#f4b852] tabular-nums">
                      3+ Yrs
                    </p>
                    <p className="mt-1 text-xs text-white/70">Multinational Environments</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-extrabold italic text-white tabular-nums">
                      +50%
                    </p>
                    <p className="mt-1 text-xs text-white/70">YoY Revenue Growth</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-extrabold italic text-white tabular-nums">
                      -50%
                    </p>
                    <p className="mt-1 text-xs text-white/70">Reduction in Stock Returns</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-extrabold italic text-[#f4b852] tabular-nums">
                      &lt;4%
                    </p>
                    <p className="mt-1 text-xs text-white/70">NPL Maintained (+10% Growth)</p>
                  </div>
                </div>

                <div className="space-y-2 pr-16 text-xs text-white/75">
                  <p className="font-medium text-white">PT Advanta Seeds Indonesia · Bank Mandiri</p>
                  <p>
                    Bachelor of Financial Management — Universitas Pembangunan Nasional
                    &apos;Veteran&apos; Jawa Timur
                  </p>
                </div>
              </div>

              {/* Bottom-right concave cutout echoing hero card geometry (unclipped) */}
              <div className="absolute -right-px -bottom-px z-10 flex h-[74px] w-[74px] items-end justify-end rounded-tl-[36px] bg-[#faf9f5] pr-0.5 pb-0.5">
                <a
                  href="#contact"
                  aria-label="Contact Aditya Wiratama"
                  className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#f4b852] hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[27px] right-0"
                >
                  <path d="M28 28 L28 0 A28 28 0 0 1 0 28 Z" fill="#faf9f5" />
                </svg>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 -left-[27px]"
                >
                  <path d="M28 28 L28 0 A28 28 0 0 1 0 28 Z" fill="#faf9f5" />
                </svg>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5c5b56]">
              <span>
                Web App:{' '}
                <a
                  href={CONTACT_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0b0b0b] underline-offset-4 hover:underline"
                >
                  {CONTACT_INFO.websiteDisplay}
                </a>
              </span>
              <a
                href={CV_PDF_URL}
                download="CV-Aditya-Wiratama.pdf"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0b0b0b] underline-offset-4 hover:text-[#d99726] hover:underline"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Bio + Core Expertise + 4 Skill Pillars */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-[#5c5b56]">
                Professional Summary / Core Expertise
              </p>
              <h2
                className="mt-3 font-display font-extrabold tracking-[-0.04em] text-[#0b0b0b]"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
                  lineHeight: 1.02,
                  textWrap: 'balance',
                }}
              >
                bridging market demand with supply chain execution
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#2c2c29]">
                <p>
                  Commercial-minded Business Analyst and Business Controller with 3+ years of
                  experience in multinational environments, specializing in bridging market demand
                  with supply chain execution.
                </p>
                <p>
                  Proven track record in driving commercial growth, delivering 50% YoY revenue
                  growth, and achieving a 50% reduction in stock returns through structured demand
                  planning and custom decision systems. Strong capability in steering
                  cross-functional alignment across Commercial, Supply Chain, and Management teams
                  to optimize revenue and inventory health.
                </p>
              </div>

              {/* Neat 2-column bulleted Core Expertise list */}
              <div className="mt-6 border-t border-[#eae7df] pt-5">
                <p className="text-xs font-semibold text-[#0b0b0b]">Core Expertise</p>
                <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 text-[13.5px] leading-snug text-[#2c2c29] sm:grid-cols-2">
                  {CORE_EXPERTISE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d99726]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2x2 Skills Matrix matching exact CV skill categories */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#eae7df] pt-7 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.index} className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-lg font-extrabold italic text-[#d99726] tabular-nums">
                      {group.index}
                    </span>
                    <h3 className="font-display text-base font-bold tracking-tight text-[#0b0b0b]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5c5b56]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
