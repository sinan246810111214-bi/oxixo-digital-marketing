import { useState } from 'react';
import { NAV_ITEMS } from '../data/content';
import { OxixoLogo } from './OxixoLogo';

interface NavbarProps {
  onSelectInterest: (interest: string) => void;
}

export function Navbar({ onSelectInterest }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleBookClick = () => {
    setMobileOpen(false);
    onSelectInterest('Book a free call');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E4E7] bg-[#FAF9F6]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Clean bold wordmark */}
        <a
          href="#top"
          aria-label="OXIXO home"
          className="py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          <OxixoLogo />
        </a>

        {/* Zone 2: Minimal single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-sm font-medium text-[#52525B] transition-colors duration-150 hover:border-[#18181B] hover:text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single solid rectangular CTA + mobile Menu/Close text button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden min-h-[40px] cursor-pointer items-center justify-center rounded-[2px] bg-[#14532D] px-4 py-2 text-sm font-medium text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] sm:inline-flex"
          >
            Book a free call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[#D4D4D8] px-3.5 text-sm font-medium text-[#18181B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] md:hidden"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E4E4E7] bg-[#FAF9F6] px-5 py-4 sm:px-8 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#E4E4E7]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-[#18181B] transition-colors duration-150 hover:text-[#14532D]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-2 sm:hidden">
            <button
              type="button"
              onClick={handleBookClick}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors duration-150 hover:bg-[#0F3F22]"
            >
              Book a free call
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
