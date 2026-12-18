import { CalendarCheck, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants/assets';
import { TranslationContent } from '../i18n/types';

interface MobileBottomDockProps {
  t: TranslationContent;
  onBookClick: () => void;
}

export function MobileBottomDock({ t, onBookClick }: MobileBottomDockProps) {
  return (
    <div
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E9E2D9] bg-[#FAF8F5]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CONTACT_INFO.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1E7E48] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition-colors active:bg-[#176439]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} />
          <span>{t.mobileDock.whatsapp}</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A68158] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition-colors active:bg-[#8D6B46]"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.9} />
          <span>{t.mobileDock.book}</span>
        </button>
      </div>
    </div>
  );
}
