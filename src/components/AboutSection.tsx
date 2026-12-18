import { Award, Languages, Scale } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/assets';
import { TranslationContent } from '../i18n/types';

interface AboutSectionProps {
  t: TranslationContent;
}

const HIGHLIGHT_ICONS = [Scale, Languages, Award] as const;

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="chi-sono" className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Seated Desk Portrait */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E9E2D9] bg-white shadow-[0_22px_54px_-26px_rgba(33,24,21,0.16)]">
              <div className="aspect-square w-full">
                <img
                  src={BRAND_ASSETS.aboutPortrait}
                  alt={t.about.portraitAlt}
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Bio & Highlight Chips */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8E4A44] uppercase">
              {t.about.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#211815] sm:text-[2.65rem]">
              {t.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#4A423E]">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Highlight Pillars */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E9E2D9] pt-6">
              {t.about.highlights.map((highlight, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? Award;
                return (
                  <div
                    key={highlight}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E9E2D9] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#211815] shadow-2xs"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#A68158]" strokeWidth={1.7} />
                    <span>{highlight}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
