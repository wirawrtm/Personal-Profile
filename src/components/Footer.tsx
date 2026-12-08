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
      </div>
    </footer>
  );
}
