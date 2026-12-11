import { OXIXO_CONTACT } from '../data/content';
import { buildWhatsAppUrl } from '../utils/marketing';

interface MobileStickyBarProps {
  selectedInterest: string;
  onRequestCall: () => void;
}

export function MobileStickyBar({
  selectedInterest,
  onRequestCall,
}: MobileStickyBarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    { interest: selectedInterest },
    OXIXO_CONTACT.whatsappDigits
  );

  return (
    <div
      data-testid="mobile-sticky-bar"
      aria-label="Quick mobile contact actions"
      className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-2 border-t border-[#E4E4E7] bg-[#FAF9F6] md:hidden"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[44px] items-center justify-center border-r border-[#E4E4E7] bg-[#FAF9F6] px-4 text-sm font-medium text-[#18181B] whitespace-nowrap transition-colors hover:bg-[#F4F3EE]"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={onRequestCall}
        className="flex min-h-[44px] cursor-pointer items-center justify-center bg-[#14532D] px-4 text-sm font-medium text-[#FAF9F6] whitespace-nowrap transition-colors hover:bg-[#0F3F22]"
      >
        Book a free call
      </button>
    </div>
  );
}
