import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LegalDocType, TranslationContent } from '../i18n/types';

interface LegalModalProps {
  docType: LegalDocType | null;
  t: TranslationContent;
  onClose: () => void;
}

export function LegalModal({ docType, t, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) {
    return null;
  }

  const isPrivacy = docType === 'privacy';
  const title = isPrivacy ? t.legal.privacyTitle : t.legal.cookieTitle;
  const sections = isPrivacy ? t.legal.privacySections : t.legal.cookieSections;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#211815]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E9E2D9] bg-[#FAF8F5] p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E2D9] pb-4">
          <div>
            <h2
              id="legal-modal-title"
              className="font-serif text-[1.85rem] font-semibold leading-tight text-[#211815]"
            >
              {title}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#6B605A]">{t.legal.lastUpdated}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.meta.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9E2D9] bg-white text-[#211815] transition-colors hover:bg-[#F3EFE9]"
          >
            <X className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {sections.map((section) => (
            <section key={section.heading}>
              <h3 className="text-[15px] font-semibold text-[#211815]">{section.heading}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#4A423E]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-7 flex justify-end border-t border-[#E9E2D9] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#211815] px-6 py-2 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#3A2C27]"
          >
            {t.meta.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
