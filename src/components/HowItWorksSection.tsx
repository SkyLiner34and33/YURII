import { MapPin, Video } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/assets';
import { TranslationContent } from '../i18n/types';

interface HowItWorksSectionProps {
  t: TranslationContent;
}

export function HowItWorksSection({ t }: HowItWorksSectionProps) {
  return (
    <section
      id="come-funziona"
      className="border-t border-[#E9E2D9]/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8E4A44] uppercase">
            {t.howItWorks.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#211815] sm:text-[2.65rem]">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A423E]">
            {t.howItWorks.subheading}
          </p>
        </div>

        {/* 3-Step Horizontal Flow */}
        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-[22px] border border-[#E9E2D9] bg-[#FAF8F5] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-[2.25rem] font-semibold leading-none text-[#A68158] tabular-nums">
                  {step.number}.
                </span>
                <span className="h-[1px] w-12 bg-[#E9E2D9]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-[1.45rem] font-semibold leading-snug text-[#211815]">
                {step.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4A423E]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Studio Atmosphere Visual Showcase Banner */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#E9E2D9] bg-[#FAF8F5] shadow-[0_20px_50px_-28px_rgba(33,24,21,0.16)] lg:mt-14">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Clean Unobstructed Office Interior Photo */}
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3EFE9] lg:col-span-8 lg:aspect-auto lg:min-h-[380px]">
              <img
                src={BRAND_ASSETS.officeInterior}
                alt={t.howItWorks.studioPhotoAlt}
                className="h-full w-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Refined Editorial Side Caption Panel */}
            <div className="flex flex-col justify-between bg-[#211815] p-7 text-[#FAF8F5] sm:p-9 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D7BA98] uppercase">
                  {t.howItWorks.studioBannerTag}
                </p>
                <h3 className="mt-3 font-serif text-[1.75rem] font-medium leading-[1.2] text-[#FAF8F5]">
                  {t.howItWorks.studioBannerTitle}
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.7] text-[#DDD3C8]">
                  {t.howItWorks.studioBannerCaption}
                </p>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/12 pt-5 text-[13px] text-[#E6DDD3]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C9A276]" strokeWidth={1.7} />
                  <span>{t.hero.formatStudio}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Video className="h-4 w-4 shrink-0 text-[#C9A276]" strokeWidth={1.7} />
                  <span>
                    {t.hero.formatZoom} · {t.hero.formatMeet}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
