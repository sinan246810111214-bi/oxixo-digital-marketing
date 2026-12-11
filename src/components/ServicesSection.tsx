import { SERVICES } from '../data/content';

interface ServicesSectionProps {
  onSelectInterest: (interest: string) => void;
}

export function ServicesSection({ onSelectInterest }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[#E4E4E7] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#14532D]">
            Complete 360° services
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#18181B] [text-wrap:balance] sm:text-4xl lg:text-[2.65rem]">
            Everything you need to bring customers online, handled by one team
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#52525B]">
            No coordinating three separate freelancers for search, ads, and reels. Every service below is available inside our monthly plans or as a focused engagement.
          </p>
        </div>

        {/* Full-width horizontal numbered editorial rows separated by 1px solid #E4E4E7 */}
        <ol className="mt-12 border-t border-[#E4E4E7]">
          {SERVICES.map((service) => (
            <li
              key={service.number}
              data-testid="service-row"
              className="grid grid-cols-1 gap-3 border-b border-[#E4E4E7] py-7 sm:py-8 lg:grid-cols-12 lg:items-baseline lg:gap-6"
            >
              <span className="font-serif text-lg font-medium text-[#14532D] tabular-nums lg:col-span-1">
                {service.number}
              </span>

              <h3 className="font-serif text-xl font-medium tracking-[-0.02em] text-[#18181B] sm:text-2xl lg:col-span-4">
                {service.title}
              </h3>

              <p className="text-sm leading-[1.7] text-[#52525B] sm:text-base lg:col-span-5">
                {service.description}
              </p>

              <div className="pt-1 lg:col-span-2 lg:pt-0 lg:text-right">
                <button
                  type="button"
                  onClick={() => onSelectInterest(service.inquiryValue)}
                  aria-label={`Inquire about ${service.title}`}
                  className="inline-flex min-h-[40px] cursor-pointer items-center border-b border-[#D4D4D8] pb-0.5 text-sm font-medium text-[#18181B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#14532D] hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
                >
                  Inquire →
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
