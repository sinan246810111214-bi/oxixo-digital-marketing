import { useState } from 'react';
import { FAQ_ITEMS, OXIXO_CONTACT } from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[#E4E4E7] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#14532D]">FAQ</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#18181B] [text-wrap:balance] sm:text-4xl">
              Straight answers to common questions
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-[#52525B] sm:text-base">
              Have a specific question about your city, budget, or industry? Email us directly at{' '}
              <a
                href={`mailto:${OXIXO_CONTACT.email}`}
                className="font-medium text-[#18181B] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#14532D]"
              >
                {OXIXO_CONTACT.email}
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id}>
                    <dt>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-medium text-[#18181B] transition-colors duration-150 hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 font-serif text-2xl font-normal leading-none text-[#14532D]"
                        >
                          {isOpen ? '-' : '+'}
                        </span>
                      </button>
                    </dt>
                    {isOpen && (
                      <dd
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8 text-sm leading-[1.75] text-[#52525B] sm:text-base"
                      >
                        {item.answer}
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
