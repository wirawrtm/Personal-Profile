import { Fragment, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_PORTRAIT_URL } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#faf9f5]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-[1380px] px-5 pt-3 md:px-10">
        <div className="flex items-center justify-between gap-8 border-t border-b border-[#eae7df] py-4">
          {/* Zone 1: Pure geometric logo mark matching reference */}
          <a
            href="#home"
            aria-label="Aditya Wiratama — Home"
            className="inline-flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b0b0b]"
          >
            <svg
              width="48"
              height="24"
              viewBox="0 0 48 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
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
          </a>

          {/* Zone 2: Clean single-line links separated by subtle diagonal slashes */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.map((item, idx) => (
              <Fragment key={item.href}>
                {idx > 0 && (
                  <span aria-hidden="true" className="select-none text-xs text-[#e2dfd6]">
                    /
                  </span>
                )}
                <a
                  href={item.href}
                  className="whitespace-nowrap shrink-0 text-[13px] font-medium text-[#141414] underline-offset-4 transition-colors duration-150 hover:text-[#d99726] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b0b0b]"
                >
                  {item.label}
                </a>
              </Fragment>
            ))}
          </nav>

          {/* Zone 3: Profile avatar anchor + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#about"
              aria-label="Aditya Wiratama — About"
              className="inline-flex items-center rounded-full transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b0b0b]"
            >
              <img
                src={HERO_PORTRAIT_URL}
                alt="Aditya Wiratama"
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-full border border-black/10 object-cover object-right-top"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-[#0b0b0b] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-b border-[#eae7df] bg-[#faf9f5] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[#0b0b0b] transition-colors hover:text-[#d99726]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
