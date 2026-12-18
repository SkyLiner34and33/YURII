import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarCheck,
  FileText,
  Globe2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Monitor,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';
import { ServiceCategoryId, TranslationContent } from '../i18n/types';
import { ServiceFilter } from '../utils/siteLogic';

interface HeroSectionProps {
  t: TranslationContent;
  activeServiceFilter: ServiceFilter;
  onSelectCategoryFromQuickBar: (categoryId: ServiceCategoryId) => void;
  onBookClick: () => void;
}

const QUICK_CATEGORY_ICONS: Record<ServiceCategoryId, typeof Globe2> = {
  linguistic: Globe2,
  fiscal: FileText,
  property: Building2,
  work: Briefcase,
  pension: HeartHandshake,
  immigration: ShieldCheck,
};

export function HeroSection({
  t,
  activeServiceFilter,
  onSelectCategoryFromQuickBar,
  onBookClick,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-x-clip pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Hero Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & Dual CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center rounded-full border border-[#E9E2D9] bg-white px-4 py-1.5 text-xs font-medium tracking-[0.01em] text-[#8E4A44] shadow-2xs sm:text-[13px]">
              {t.hero.eyebrow}
            </div>

            <h1 className="mt-5 font-serif text-[2.45rem] font-semibold leading-[1.06] tracking-[-0.015em] text-[#211815] sm:text-[3.2rem] lg:text-[3.75rem]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.7] text-[#4A423E] sm:text-[17px]">
              {t.hero.subheadline}
            </p>

            {/* Dual CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#A68158] px-7 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(166,129,88,0.65)] transition-all duration-150 hover:bg-[#8D6B46] active:scale-[0.99]"
              >
                <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                <span>{t.hero.primaryCta}</span>
              </button>

              <a
                href={CONTACT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#D8CEC2] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#211815] whitespace-nowrap transition-colors duration-150 hover:border-[#1E7E48] hover:text-[#1E7E48]"
              >
                <MessageCircle
                  className="h-4.5 w-4.5 shrink-0 text-[#1E7E48]"
                  strokeWidth={1.8}
                />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Format Chips directly under CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#E9E2D9] pt-5 text-[13.5px] font-medium text-[#4A423E]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#8E4A44]" strokeWidth={1.7} />
                <span>{t.hero.formatStudio}</span>
              </span>
              <span aria-hidden="true" className="hidden text-[#CFC4B7] sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Monitor className="h-4 w-4 shrink-0 text-[#355E8C]" strokeWidth={1.7} />
                <span>{t.hero.formatZoom}</span>
              </span>
              <span aria-hidden="true" className="hidden text-[#CFC4B7] sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video className="h-4 w-4 shrink-0 text-[#355E8C]" strokeWidth={1.7} />
                <span>{t.hero.formatMeet}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Elevated Crisp-White Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[440px] overflow-hidden rounded-3xl border border-[#E9E2D9] bg-white shadow-[0_24px_60px_-24px_rgba(33,24,21,0.16)] lg:ml-auto lg:max-w-none">
              <div className="aspect-[4/5] w-full bg-white">
                <img
                  src={BRAND_ASSETS.heroPortrait}
                  alt={t.hero.portraitAlt}
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Subtle floating glass pill at bottom corner */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-start sm:inset-x-5 sm:bottom-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E9E2D9]/90 bg-white/90 px-4 py-2 text-xs font-medium text-[#211815] shadow-md backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A68158]" strokeWidth={1.8} />
                  <span>{t.hero.portraitCaptionPill}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* B. Quick-Selector Concierge Bar */}
        <div className="mt-12 rounded-[24px] border border-[#E9E2D9] bg-white p-5 shadow-[0_14px_40px_-22px_rgba(33,24,21,0.1)] sm:p-7 lg:mt-14">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-serif text-[1.55rem] font-semibold leading-tight text-[#211815] sm:text-[1.75rem]">
              {t.quickSelector.title}
            </h2>
            <p className="text-[13.5px] text-[#6B605A]">{t.quickSelector.subtitle}</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.categories.map((category) => {
              const Icon = QUICK_CATEGORY_ICONS[category.id];
              const isSelected = activeServiceFilter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategoryFromQuickBar(category.id)}
                  className={`group flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left text-[13.5px] font-medium leading-snug transition-all duration-150 ${
                    isSelected
                      ? 'border-[#A68158] bg-[#A68158] text-white shadow-xs'
                      : 'border-[#E9E2D9] bg-[#FAF8F5] text-[#211815] hover:border-[#A68158]/70 hover:bg-[#F3EFE9]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected
                          ? 'text-white'
                          : 'text-[#8E4A44] group-hover:text-[#A68158]'
                      }`}
                      strokeWidth={1.7}
                    />
                    <span>{category.title}</span>
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                      isSelected ? 'text-white' : 'text-[#8D6B46]'
                    }`}
                    strokeWidth={1.8}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* C. Trust & Credentials Strip (4 minimalist Bento cards) */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.trust.map((metric) => (
            <div
              key={metric.value}
              className="rounded-[20px] border border-[#E9E2D9] bg-white p-5 sm:p-6"
            >
              <p className="font-serif text-[1.75rem] font-semibold leading-none tracking-[-0.01em] text-[#211815] tabular-nums sm:text-[1.95rem]">
                {metric.value}
              </p>
              <div className="my-3 h-[1.5px] w-8 bg-[#8E4A44]/45" aria-hidden="true" />
              <p className="text-[13.5px] leading-relaxed text-[#4A423E]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
