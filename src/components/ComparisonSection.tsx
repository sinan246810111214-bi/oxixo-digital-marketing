import { useState } from 'react';
import {
  COMPARISON_ROWS,
  PRICING_PLANS,
  TRADITIONAL_BENCHMARKS,
} from '../data/content';
import { calculateAgencySavings, formatINR } from '../utils/marketing';

interface ComparisonSectionProps {
  onSelectInterest: (interest: string) => void;
}

export function ComparisonSection({ onSelectInterest }: ComparisonSectionProps) {
  const [benchmark, setBenchmark] = useState<number>(50000);
  const [selectedPlanId, setSelectedPlanId] = useState<'starter' | 'growth' | 'scale'>('growth');

  const activePlan =
    PRICING_PLANS.find((plan) => plan.id === selectedPlanId) ?? PRICING_PLANS[1];
  const savings = calculateAgencySavings(benchmark, activePlan.monthlyPriceINR);

  return (
    <section
      id="why-oxixo"
      className="border-b border-[#E4E4E7] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#14532D]">Why OXIXO</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#18181B] [text-wrap:balance] sm:text-4xl lg:text-[2.65rem]">
            Why traditional agencies don&apos;t work for small businesses
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#52525B]">
            Most growing Indian businesses don&apos;t need an agency with a downtown glass office and a twelve-slide deck every month. They need steady work that turns ad spend and search traffic into real enquiries.
          </p>
        </div>

        {/* Pure typographic border-lined comparison table */}
        <div className="mt-12 overflow-x-auto border border-[#E4E4E7] bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E4E4E7] bg-[#F4F3EE]">
                <th
                  scope="col"
                  className="w-[24%] border-r border-[#E4E4E7] px-6 py-4 text-sm font-semibold text-[#18181B]"
                >
                  Comparison
                </th>
                <th
                  scope="col"
                  className="w-[38%] border-r border-[#E4E4E7] px-6 py-4 text-sm font-semibold text-[#52525B]"
                >
                  Traditional Agencies
                </th>
                <th
                  scope="col"
                  className="w-[38%] px-6 py-4 text-sm font-semibold text-[#14532D]"
                >
                  OXIXO
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <th
                    scope="row"
                    className="border-r border-[#E4E4E7] px-6 py-5 text-sm font-semibold text-[#18181B] align-top sm:text-base"
                  >
                    {row.dimension}
                  </th>
                  <td className="border-r border-[#E4E4E7] px-6 py-5 text-sm leading-relaxed text-[#52525B] align-top sm:text-base">
                    {row.traditional}
                  </td>
                  <td className="bg-[#14532D]/[0.03] px-6 py-5 text-sm font-medium leading-relaxed text-[#18181B] align-top sm:text-base">
                    {row.oxixo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Grounded retainer savings comparison strip */}
        <div
          aria-label="Annual retainer comparison"
          className="mt-8 flex flex-col justify-between gap-6 border border-[#E4E4E7] bg-white p-6 lg:flex-row lg:items-center lg:p-7"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:gap-7">
            <div>
              <span className="block text-xs font-medium text-[#52525B]">
                Typical agency retainer
              </span>
              <div
                role="group"
                aria-label="Typical monthly agency retainer"
                className="mt-2 inline-flex border border-[#E4E4E7] bg-[#FAF9F6]"
              >
                {TRADITIONAL_BENCHMARKS.map((amount) => {
                  const isActive = benchmark === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setBenchmark(amount)}
                      aria-pressed={isActive}
                      className={`min-h-[38px] cursor-pointer px-3.5 py-1.5 text-sm tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D] ${
                        isActive
                          ? 'bg-[#18181B] font-medium text-[#FAF9F6]'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {formatINR(amount)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#52525B]">
                Compare with OXIXO
              </span>
              <div
                role="group"
                aria-label="OXIXO plan for comparison"
                className="mt-2 inline-flex border border-[#E4E4E7] bg-[#FAF9F6]"
              >
                {PRICING_PLANS.map((plan) => {
                  const isActive = selectedPlanId === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlanId(plan.id)}
                      aria-pressed={isActive}
                      className={`min-h-[38px] cursor-pointer px-3.5 py-1.5 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D] ${
                        isActive
                          ? 'bg-[#18181B] font-medium text-[#FAF9F6]'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {plan.name.replace(' Plan', '')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <div data-testid="savings-output">
              <p className="text-xs text-[#52525B]">
                Estimated annual retainer saved ({savings.savingsPercent}% lower)
              </p>
              <p className="mt-0.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[#14532D] tabular-nums sm:text-3xl">
                {formatINR(savings.annualSavings)}
                <span className="ml-1.5 font-sans text-xs font-normal text-[#52525B]">
                  / year ({formatINR(savings.monthlySavings)}/mo)
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectInterest(activePlan.inquiryValue)}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-[2px] border border-[#18181B] bg-white px-4 py-2 text-sm font-medium text-[#18181B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#18181B] hover:text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Ask about {activePlan.name.replace(' Plan', '')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
