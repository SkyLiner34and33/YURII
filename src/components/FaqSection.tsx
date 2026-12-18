import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationContent } from '../i18n/types';

interface FaqSectionProps {
  t: TranslationContent;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8E4A44] uppercase">
            {t.faq.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#211815] sm:text-[2.65rem]">
            {t.faq.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15.5px] leading-relaxed text-[#4A423E]">
            {t.faq.subheading}
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[20px] border border-[#E9E2D9] bg-white transition-colors duration-150 hover:border-[#D7C8B5]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="text-[15.5px] font-semibold leading-snug text-[#211815]">
                    {item.question}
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
                    className="border-t border-[#EFE9E0] px-5 pt-4 pb-5 text-[15px] leading-[1.7] text-[#4A423E] sm:px-6"
                  >
                    {item.answer}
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
