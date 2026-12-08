import { CONTACT_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#eae7df] bg-[#faf9f5] py-8">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-5 text-xs text-[#5c5b56] sm:flex-row sm:items-center md:px-10">
        <div className="flex items-center gap-3">
          <svg width="32" height="16" viewBox="0 0 48 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="12" r="10" fill="#0b0b0b" />
            <path
              d="M32 2C26.4772 2 22 6.47715 22 12C22 17.5228 26.4772 22 32 22V2Z"
              fill="#0b0b0b"
            />
            <path
              d="M44 2C38.4772 2 34 6.47715 34 12C34 17.5228 38.4772 22 44 22V2Z"
              fill="#0b0b0b"
            />
          </svg>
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
