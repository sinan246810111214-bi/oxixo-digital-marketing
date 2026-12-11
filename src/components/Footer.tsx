import { NAV_ITEMS, OXIXO_CONTACT } from '../data/content';
import { OxixoLogo } from './OxixoLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-[#FAF9F6] pb-20 pt-10 text-[#52525B] md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E4E7] pb-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
            <a href="#top" aria-label="OXIXO home">
              <OxixoLogo />
            </a>
            <span className="text-sm text-[#52525B]">
              Based in {OXIXO_CONTACT.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[#52525B] transition-colors duration-150 hover:text-[#18181B]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${OXIXO_CONTACT.email}`}
              className="font-medium text-[#18181B] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#14532D]"
            >
              {OXIXO_CONTACT.email}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#52525B] sm:flex-row sm:items-center">
          <p>© 2026 OXIXO Digital Marketing Agency. Serving businesses across India.</p>
          <p>Kerala, India</p>
        </div>
      </div>
    </footer>
  );
}
