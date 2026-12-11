import { PRICING_PLANS } from '../data/content';
import {
  BillingCycle,
  calculatePlanPricing,
  formatINR,
} from '../utils/marketing';

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  selectedInterest: string;
  onSelectPlan: (inquiryValue: string) => void;
}

export function PricingSection({
  billingCycle,
  onBillingCycleChange,
  selectedInterest,
  onSelectPlan,
}: PricingSectionProps) {
  return (
    <section
      id="plans"
      className="border-b border-[#E4E4E7] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D]">
              Complete startup &amp; local business plans
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#18181B] [text-wrap:balance] sm:text-4xl lg:text-[2.65rem]">
              Simple monthly pricing with no hidden agency extras
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#52525B]">
              Pick the monthly package that matches your current stage. Indicative starting INR rates can be tailored after a quick audit of your business.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex self-start border border-[#E4E4E7] bg-white lg:self-auto"
          >
            <button
              type="button"
              onClick={() => onBillingCycleChange('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`min-h-[42px] cursor-pointer px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D] ${
                billingCycle === 'monthly'
                  ? 'bg-[#18181B] text-[#FAF9F6]'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => onBillingCycleChange('quarterly')}
              aria-pressed={billingCycle === 'quarterly'}
              className={`min-h-[42px] cursor-pointer px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D] ${
                billingCycle === 'quarterly'
                  ? 'bg-[#18181B] text-[#FAF9F6]'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              Quarterly · Save 15%
            </button>
          </div>
        </div>

        {/* 3 Clean rectangular pricing blocks with sharp 1px borders */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const pricing = calculatePlanPricing(plan.monthlyPriceINR, billingCycle);
            const isSelected = selectedInterest === plan.inquiryValue;
            const isFeatured = plan.featured;

            return (
              <article
                key={plan.id}
                data-testid={`plan-card-${plan.id}`}
                className={`flex flex-col justify-between border bg-white p-7 sm:p-8 ${
                  isFeatured
                    ? 'border-[#14532D] bg-[#FFFFFF]'
                    : 'border-[#E4E4E7]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <p
                      className={`text-xs font-medium ${
                        isFeatured ? 'text-[#14532D]' : 'text-[#52525B]'
                      }`}
                    >
                      {plan.kicker}
                    </p>
                    {isFeatured && (
                      <span className="text-xs font-semibold text-[#14532D]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-medium tracking-[-0.02em] text-[#18181B]">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#52525B]">{plan.subtitle}</p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-y border-[#E4E4E7] py-5">
                    <span
                      data-testid={`plan-price-${plan.id}`}
                      className="font-serif text-4xl font-medium tracking-[-0.03em] text-[#18181B] tabular-nums"
                    >
                      {formatINR(pricing.monthlyEffective)}
                    </span>
                    <span className="text-sm text-[#52525B]">/ month</span>
                  </div>

                  <p className="mt-3 text-xs text-[#52525B] tabular-nums">
                    {billingCycle === 'quarterly'
                      ? `Billed ${formatINR(pricing.billedTotal)} quarterly · Save ${formatINR(pricing.savingsPerMonth)}/month`
                      : 'Flat monthly management fee · No lock-in'}
                  </p>

                  <ul className="mt-5 divide-y divide-[#E4E4E7]">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="py-3 text-sm leading-relaxed text-[#18181B] first:pt-0 last:pb-0 sm:text-[15px]"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.inquiryValue)}
                    className={`flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[2px] px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                      isFeatured
                        ? 'bg-[#14532D] text-[#FAF9F6] hover:bg-[#0F3F22]'
                        : 'border border-[#18181B] bg-white text-[#18181B] hover:bg-[#18181B] hover:text-[#FAF9F6]'
                    }`}
                  >
                    {isSelected ? `${plan.name} selected` : plan.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 border-t border-[#E4E4E7] pt-5 text-sm leading-relaxed text-[#52525B]">
          Note: Ad spend paid to Meta or Google is billed directly to your account. You only pay our flat monthly management fee.
        </p>
      </div>
    </section>
  );
}
