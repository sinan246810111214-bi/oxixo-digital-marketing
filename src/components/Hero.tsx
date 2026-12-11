import { OXIXO_CONTACT } from '../data/content';
import { buildWhatsAppUrl } from '../utils/marketing';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    { interest: 'Complete monthly digital marketing plans' },
    OXIXO_CONTACT.whatsappDigits
  );

  return (
    <section
      id="top"
      className="border-b border-[#E4E4E7] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="max-w-4xl">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B]">
            <span aria-hidden="true" className="text-[#15803D]">
              ●
            </span>
            <span>Accepting new startup &amp; local business clients</span>
          </p>

          <h1 className="mt-6 font-serif text-[clamp(2.35rem,4.8vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#18181B] [text-wrap:balance]">
            Complete digital marketing for Indian startups and local businesses — without the ₹50,000 agency retainer.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-[1.7] text-[#52525B] sm:text-lg">
            We handle your Google rankings, Meta ads, social media content, and website under one transparent, pocket-friendly monthly plan. Built for businesses that care about real leads, not agency jargon.
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#plans"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] bg-[#14532D] px-6 py-3 text-sm font-medium text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] sm:text-base"
            >
              See monthly plans
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center border-b border-[#18181B] pb-0.5 text-sm font-medium text-[#18181B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#14532D] hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] sm:text-base"
            >
              Chat directly on WhatsApp →
            </a>
          </div>
        </div>

        {/* Left-aligned editorial ground facts separated by 1px hairline */}
        <dl className="mt-14 grid max-w-4xl grid-cols-1 gap-6 border-t border-[#E4E4E7] pt-7 sm:grid-cols-3 sm:gap-10">
          <div>
            <dt className="text-xs font-medium text-[#52525B]">Starting plan</dt>
            <dd className="mt-1 font-serif text-xl font-medium tracking-[-0.02em] text-[#18181B] tabular-nums">
              ₹4,999 / month
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#52525B]">Commitment</dt>
            <dd className="mt-1 font-serif text-xl font-medium tracking-[-0.02em] text-[#18181B]">
              Month-to-month
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#52525B]">Location</dt>
            <dd className="mt-1 font-serif text-xl font-medium tracking-[-0.02em] text-[#18181B]">
              Kerala · Pan-India
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
