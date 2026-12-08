import {
  Briefcase,
  Download,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CV_PDF_URL,
  EDUCATION_ITEMS,
  WORK_EXPERIENCES,
} from '../data/portfolioData';

function CompanyMark({ company }: { company: string }) {
  const isAdvanta = company.toLowerCase().includes('advanta');

  if (isAdvanta) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#f4b852]/25 text-[#0b0b0b]"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <path
            d="M10 3C6.5 5.2 4.5 8.5 4.5 11.8C4.5 14.9 7 17 10 17C13 17 15.5 14.9 15.5 11.8C15.5 8.5 13.5 5.2 10 3Z"
            fill="#f4b852"
            stroke="#0b0b0b"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M10 7V16.5" stroke="#0b0b0b" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0b0b0b] text-[#f4b852]"
    >
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <path
          d="M3.5 13.5C6.2 9.2 10.6 7.4 16.5 6.5"
          stroke="#f4b852"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M5.5 15.2C8.4 12.1 12 10.9 16.5 10.4"
          stroke="#faf9f5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="overflow-x-clip border-t border-[#eae7df] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Intro + Key Metrics + Education Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#5c5b56]">
              Work Experience / 2019 – Present
            </p>
            <h2
              className="mt-2 font-display font-extrabold tracking-[-0.04em] text-[#0b0b0b]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                lineHeight: 0.98,
                textWrap: 'balance',
              }}
            >
              career timeline
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5c5b56]">
              Proven track record in business analysis, commercial controlling, and data-driven
              growth across multinational agribusiness and national banking.
            </p>

            {/* Condensed italic CV highlights echoing hero stats */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#eae7df] pt-6">
              <div>
                <p className="font-display text-3xl font-extrabold italic tracking-tight text-[#0b0b0b] tabular-nums">
                  +10%
                </p>
                <p className="mt-1 text-xs text-[#5c5b56]">Business growth (Bank Mandiri)</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold italic tracking-tight text-[#0b0b0b] tabular-nums">
                  &lt;4%
                </p>
                <p className="mt-1 text-xs text-[#5c5b56]">NPL ratio maintained</p>
              </div>
            </div>

            {/* Education Block matching CV */}
            <div className="mt-8 border-t border-[#eae7df] pt-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.14em] text-[#0b0b0b] uppercase">
                <GraduationCap className="h-4 w-4 text-[#d99726]" aria-hidden="true" />
                <span>Education</span>
              </div>
              <div className="mt-4 space-y-4">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.institution}>
                    <span className="inline-block rounded-md bg-[#0b0b0b] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#faf9f5] tabular-nums">
                      {edu.period}
                    </span>
                    <p className="mt-2 font-display text-sm font-bold text-[#0b0b0b]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5c5b56]">{edu.degree}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Info & CV Download (moved after Education) */}
            <div
              id="contact"
              className="mt-8 scroll-mt-24 space-y-4 border-t border-[#eae7df] pt-6 text-sm"
            >
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">Email</p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-semibold text-[#0b0b0b] underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">Phone</p>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="font-mono font-medium text-[#0b0b0b] tabular-nums underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.25.7-1.44 1.33-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
                </svg>
                <div>
                  <p className="text-xs text-[#5c5b56]">WhatsApp</p>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, '').replace(/^0/, '62')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-[#0b0b0b] tabular-nums underline-offset-4 hover:underline"
                  >
                    Chat on WhatsApp ({CONTACT_INFO.phone})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">LinkedIn</p>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0b0b0b] underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.linkedinDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#d99726]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5c5b56]">Website</p>
                  <a
                    href={CONTACT_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0b0b0b] underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.websiteDisplay}
                  </a>
                </div>
              </div>

              <div className="border-t border-[#eae7df] pt-4">
                <a
                  href={CV_PDF_URL}
                  download="CV-Aditya-Wiratama.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0b0b0b] px-4 py-2 text-xs font-semibold text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Aditya Wiratama CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Vertical Timeline Card matching Reference Layout in Site Theme */}
          <div className="lg:col-span-8">
            <div className="relative rounded-[32px] border border-[#eae7df] bg-white px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-11">
              {/* Tilted Top-Right Tenure Ribbon Badge (Golden Amber Theme Accent) */}
              <div className="pointer-events-none absolute top-5 right-4 z-10 rotate-[9deg] rounded-full bg-[#f4b852] px-5 py-2 font-mono text-xs font-bold tracking-wide text-[#0b0b0b] shadow-[0_14px_28px_-6px_rgba(244,184,82,0.65)] sm:top-7 sm:-right-4 sm:px-6 sm:py-2.5 sm:text-sm">
                7+ Years
              </div>

              {/* Card Header: Briefcase Icon + Monospace Title */}
              <div className="flex items-center gap-3 pr-28">
                <Briefcase
                  className="h-4 w-4 shrink-0 text-[#0b0b0b] stroke-[2.2]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#0b0b0b] uppercase sm:text-sm">
                  Professional Experience
                </h3>
              </div>

              {/* Vertical Timeline Rail & Chronological Entries */}
              <div className="relative mt-9 space-y-11 sm:mt-10 sm:space-y-12">
                {/* Continuous Vertical Timeline Line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 bottom-6 left-[5px] w-px bg-[#e6e2d8]"
                />

                {WORK_EXPERIENCES.map((exp) => (
                  <article key={exp.id} className="relative pl-8 sm:pl-10">
                    {/* Golden Amber Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-[9px] left-0 h-[11px] w-[11px] rounded-full bg-[#f4b852] ring-4 ring-white"
                    />

                    {/* Dark Rounded Period Pill */}
                    <div className="inline-flex items-center rounded-lg bg-[#0b0b0b] px-4 py-1.5 font-mono text-xs font-semibold tracking-wide text-[#faf9f5] shadow-[0_8px_18px_-6px_rgba(11,11,11,0.35)] tabular-nums">
                      {exp.period}
                    </div>

                    {/* Two-Column Split: Role & Company (Left) + Description & Highlights (Right) */}
                    <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:gap-7">
                      {/* Left Column (Kotak Merah): Role "at" Brand Mark + Company Name */}
                      <div className="md:col-span-4">
                        <h4 className="flex flex-col items-start gap-2.5 text-[15px] font-semibold leading-snug text-[#141414]">
                          <span>{exp.role} at</span>
                          <span className="inline-flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#0b0b0b]">
                            <CompanyMark company={exp.company} />
                            <span>{exp.company}</span>
                          </span>
                        </h4>
                      </div>

                      {/* Right Column (Kotak Hijau): Stacked Description Paragraphs & Disciplines */}
                      <div className="md:col-span-8">
                        <div className="space-y-3.5 text-sm leading-[1.68] text-[#45443f]">
                          <p>{exp.summary}</p>

                          {exp.highlights.map((item) => (
                            <p key={item.label}>
                              <span className="font-display text-[15.5px] font-bold tracking-tight text-[#d99726]">
                                {item.label}
                              </span>{' '}
                              — {item.detail}
                            </p>
                          ))}
                        </div>

                        {/* Quiet Discipline Footer Line */}
                        <p className="mt-4 font-mono text-[11px] text-[#7a7870]">
                          {exp.disciplines.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

