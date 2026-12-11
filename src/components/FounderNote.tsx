import { OXIXO_MEDIA } from '../data/content';
import { SafeImage } from './SafeImage';

export function FounderNote() {
  return (
    <section
      aria-labelledby="founder-note-heading"
      className="border-b border-[#E4E4E7] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch border border-[#E4E4E7] bg-white lg:grid-cols-12">
          {/* Founder portrait column */}
          <figure className="flex flex-col border-b border-[#E4E4E7] bg-white lg:col-span-4 lg:border-b-0 lg:border-r">
            <div className="flex-1 overflow-hidden bg-white">
              <SafeImage
                src={OXIXO_MEDIA.founderPortrait.src}
                alt={OXIXO_MEDIA.founderPortrait.alt}
                fallbackLabel="Sinan VK, Founder at OXIXO"
                className="aspect-[3/4] w-full object-cover object-top lg:h-full lg:aspect-auto"
              />
            </div>
            <figcaption className="border-t border-[#E4E4E7] bg-[#FAF9F6] px-5 py-3 text-xs text-[#52525B]">
              Sinan VK · Founder, OXIXO · Kerala, India
            </figcaption>
          </figure>

          {/* Editorial note column */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8 lg:p-12">
            <div>
              <p className="text-sm font-medium text-[#14532D]">Founder note</p>
              <h2
                id="founder-note-heading"
                className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#18181B] [text-wrap:balance] sm:text-4xl"
              >
                A quick note before you hire us
              </h2>

              <blockquote className="mt-6 space-y-4 text-base leading-[1.8] text-[#18181B] sm:text-lg">
                <p>
                  &ldquo;Most small businesses and startups in India get burned by agencies charging huge retainers while delivering generic templates. I started OXIXO in Kerala with a simple rule: offer complete, honest digital marketing at a price a growing Indian business can actually afford. No middlemen, no long contracts — just consistent work that brings customers to your door.&rdquo;
                </p>
              </blockquote>
            </div>

            <div className="mt-8 border-t border-[#E4E4E7] pt-5">
              <p className="font-serif text-lg font-medium text-[#18181B]">
                — Sinan VK
              </p>
              <p className="mt-0.5 text-sm text-[#52525B]">
                Founder at OXIXO · Kerala, serving clients across India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
