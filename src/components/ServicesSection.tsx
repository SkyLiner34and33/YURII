import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  FileText,
  Globe2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { ServiceCategory, ServiceCategoryId, TranslationContent } from '../i18n/types';
import {
  buildWhatsAppServiceUrl,
  filterServiceCategories,
  ServiceFilter,
} from '../utils/siteLogic';

interface ServicesSectionProps {
  t: TranslationContent;
  activeFilter: ServiceFilter;
  onFilterChange: (filter: ServiceFilter) => void;
  expandedMobileId: ServiceCategoryId | null;
  onToggleMobileCategory: (categoryId: ServiceCategoryId) => void;
  onBookClick: () => void;
}

const SERVICE_ICONS: Record<ServiceCategoryId, typeof Globe2> = {
  linguistic: Globe2,
  fiscal: FileText,
  property: Building2,
  work: Briefcase,
  pension: HeartHandshake,
  immigration: ShieldCheck,
};

export function ServicesSection({
  t,
  activeFilter,
  onFilterChange,
  expandedMobileId,
  onToggleMobileCategory,
  onBookClick,
}: ServicesSectionProps) {
  const visibleCategories = filterServiceCategories(t.services.categories, activeFilter);
  const isSingleFocus = activeFilter !== 'all';

  const renderCardActions = (category: ServiceCategory) => (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE9E0] pt-4">
      <a
        href={buildWhatsAppServiceUrl(t.services.whatsappPrefillPrefix, category.title)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1E7E48] transition-colors hover:text-[#176439]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
        <span>{t.services.whatsappAction}</span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
      </a>

      <button
        type="button"
        onClick={onBookClick}
        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#A68158] transition-colors hover:text-[#8D6B46]"
      >
        <span>{t.services.bookAction}</span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
      </button>
    </div>
  );

  return (
    <section
      id="servizi"
      className="border-y border-[#E9E2D9]/80 bg-[#F3EFE9]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8E4A44] uppercase">
            {t.services.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#211815] sm:text-[2.65rem]">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A423E]">
            {t.services.subheading}
          </p>
        </div>

        {/* Desktop Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.services.heading}
          className="mt-8 hidden flex-wrap items-center gap-2 md:flex"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => onFilterChange('all')}
            className={`min-h-[40px] rounded-full border px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-150 ${
              activeFilter === 'all'
                ? 'border-[#211815] bg-[#211815] text-[#FAF8F5]'
                : 'border-[#E9E2D9] bg-white text-[#4A423E] hover:border-[#A68158] hover:text-[#211815]'
            }`}
          >
            {t.services.allTab}
          </button>

          {t.services.categories.map((category) => {
            const isActive = activeFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(category.id)}
                className={`min-h-[40px] rounded-full border px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'border-[#A68158] bg-[#A68158] text-white'
                    : 'border-[#E9E2D9] bg-white text-[#4A423E] hover:border-[#A68158] hover:text-[#211815]'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Desktop Cards Grid / Single Focused Editorial Card */}
        <div
          data-testid="services-desktop-grid"
          className={`mt-8 hidden gap-6 md:grid ${
            isSingleFocus ? 'mx-auto max-w-3xl grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = SERVICE_ICONS[category.id];
            const indexLabel = String(
              t.services.categories.findIndex((c) => c.id === category.id) + 1,
            ).padStart(2, '0');
            return (
              <article
                key={category.id}
                data-service-card={category.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E9E2D9] bg-white p-6 shadow-[0_12px_34px_-22px_rgba(33,24,21,0.12)] transition-colors duration-150 hover:border-[#D7C8B5] sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#8E4A44] ring-1 ring-[#E9E2D9]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <span className="font-serif text-lg font-medium text-[#A68158] tabular-nums">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[1.5rem] font-semibold leading-snug text-[#211815]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#6B605A]">
                    {category.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {category.items.map((item) => (
                      <li
                        key={`${idx}-${item}`}
                        className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#3B3430]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#A68158]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {renderCardActions(category)}
              </article>
            );
          })}
        </div>

        {/* Mobile Accordion View */}
        <div className="mt-7 space-y-3 md:hidden" data-testid="services-mobile-accordion">
          {t.services.categories.map((category) => {
            const Icon = SERVICE_ICONS[category.id];
            const isOpen = expandedMobileId === category.id;
            const panelId = `mobile-service-panel-${category.id}`;
            return (
              <div
                key={category.id}
                className="overflow-hidden rounded-[20px] border border-[#E9E2D9] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => onToggleMobileCategory(category.id)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#8E4A44] ring-1 ring-[#E9E2D9]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                    </span>
                    <span className="font-serif text-[1.22rem] font-semibold leading-snug text-[#211815]">
                      {category.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A68158] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.8}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="border-t border-[#EFE9E0] px-4 pt-4 pb-5"
                  >
                    <p className="text-[13.5px] leading-relaxed text-[#6B605A]">
                      {category.summary}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#3B3430]"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#A68158]"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {renderCardActions(category)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
