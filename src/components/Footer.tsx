import { BRAND_LOGO_URL, CONTACT_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#eae7df] bg-[#faf9f5] py-8">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-5 text-xs text-[#5c5b56] sm:flex-row sm:items-center md:px-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 w-11 shrink-0 items-center justify-center overflow-hidden">
            <img
              src={BRAND_LOGO_URL}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-[48px] w-[72px] max-w-none shrink-0 -translate-x-[2px] object-contain mix-blend-multiply"
            />
          </span>
          <span>
            © 2026 {CONTACT_INFO.fullName} / Business Analyst - Commercial &amp; Business Controller
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a href="#home" className="transition-colors hover:text-[#0b0b0b]">
            Home
          </a>
          <span aria-hidden="true" className="text-[#d6d2c8]">
            /
          </span>
          <a href="#about" className="transition-colors hover:text-[#0b0b0b]">
            About
          </a>
          <span aria-hidden="true" className="text-[#d6d2c8]">
            /
          </span>
          <a href="#portfolio" className="transition-colors hover:text-[#0b0b0b]">
            Portfolio
          </a>
          <span aria-hidden="true" className="text-[#d6d2c8]">
            /
          </span>
          <a href="#experience" className="transition-colors hover:text-[#0b0b0b]">
            Experience
          </a>
          <span aria-hidden="true" className="text-[#d6d2c8]">
            /
          </span>
          <a href="#contact" className="transition-colors hover:text-[#0b0b0b]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
