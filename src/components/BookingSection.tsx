import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { CONTACT_INFO } from '../constants/assets';
import { TranslationContent } from '../i18n/types';
import { copyTextWithFallback } from '../utils/siteLogic';

interface BookingSectionProps {
  t: TranslationContent;
  onCopySuccess: (message: string) => void;
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: Record<string, unknown>;
        utm?: Record<string, unknown>;
      }) => void;
    };
  }
}

export function BookingSection({ t, onCopySuccess }: BookingSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [calendlyStatus, setCalendlyStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const calendlyContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = calendlyContainerRef.current;
    if (!container) return;

    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !calendlyContainerRef.current) return;
      if (window.Calendly?.initInlineWidget) {
        calendlyContainerRef.current.innerHTML = '';
        window.Calendly.initInlineWidget({
          url: CONTACT_INFO.calendlyEmbedUrl,
          parentElement: calendlyContainerRef.current,
        });
        setCalendlyStatus('ready');
      }
    };

    if (window.Calendly?.initInlineWidget) {
      mountWidget();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-calendly-widget="true"]',
    );

    if (existingScript) {
      existingScript.addEventListener('load', mountWidget);
      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', mountWidget);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.dataset.calendlyWidget = 'true';
    script.onload = mountWidget;
    script.onerror = () => {
      if (!cancelled) {
        setCalendlyStatus('fallback');
      }
    };
    document.body.appendChild(script);

    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !window.Calendly?.initInlineWidget) {
        setCalendlyStatus('fallback');
      }
    }, 6000);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const handleCopyPhone = async () => {
    await copyTextWithFallback(CONTACT_INFO.phoneDisplay);
    setCopiedPhone(true);
    onCopySuccess(t.booking.copiedFeedback);
    window.setTimeout(() => setCopiedPhone(false), 2400);
  };

  const handleCopyEmail = async () => {
    await copyTextWithFallback(CONTACT_INFO.email);
    setCopiedEmail(true);
    onCopySuccess(t.booking.copiedFeedback);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <section
      id="prenota"
      className="border-y border-[#E9E2D9] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8E4A44] uppercase">
            {t.booking.kicker}
          </p>
          <h2 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#211815] sm:text-[2.65rem]">
            {t.booking.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A423E]">
            {t.booking.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Pricing Card + Direct Contact Cards */}
          <div className="space-y-6 lg:col-span-5">
            {/* Pricing Summary Card */}
            <div className="rounded-[24px] border border-[#E9E2D9] bg-white p-6 shadow-[0_14px_40px_-24px_rgba(33,24,21,0.12)] sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-[#EFE9E0] pb-5">
                <div>
                  <h3 className="font-serif text-[1.65rem] font-semibold leading-tight text-[#211815]">
                    {t.booking.pricingTitle}
                  </h3>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#6B605A]">
                    <Clock className="h-4 w-4 text-[#A68158]" strokeWidth={1.7} />
                    <span>{t.booking.durationLabel}</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#FAF8F5] px-4 py-2.5 text-right ring-1 ring-[#E9E2D9]">
                  <span className="font-serif text-[2rem] font-semibold leading-none text-[#211815] tabular-nums">
                    {t.booking.priceValue}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Video
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#355E8C]"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#6B605A] uppercase">
                      {t.booking.modesLabel}
                    </p>
                    <p className="mt-0.5 text-[14.5px] font-medium text-[#211815]">
                      {t.booking.modesValue}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF8F5] p-4 ring-1 ring-[#E9E2D9]">
                  <p className="text-[14px] leading-relaxed font-medium text-[#211815]">
                    {t.booking.paymentNotice}
                  </p>
                  <p className="mt-2.5 flex items-center gap-2 text-[13px] text-[#6B605A]">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#A68158]"
                      strokeWidth={1.8}
                    />
                    <span>{t.booking.reschedulePolicy}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Action Cards */}
            <div className="space-y-3">
              <p className="px-1 text-xs font-semibold tracking-[0.12em] text-[#6B605A] uppercase">
                {t.booking.contactsHeading}
              </p>

              {/* Unified Phone, WhatsApp & Viber Card (+39 338 811 8305) */}
              <div className="rounded-[20px] border border-[#E9E2D9] bg-white p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1E7E48]/10 text-[#1E7E48]">
                      <Phone className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#211815]">
                        {t.booking.unifiedContactTitle}
                      </p>
                      <a
                        href={CONTACT_INFO.phoneUrl}
                        className="mt-0.5 inline-block text-[16px] font-semibold text-[#211815] tabular-nums transition-colors hover:text-[#A68158]"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                      <p className="text-[12px] text-[#6B605A]">
                        {t.booking.unifiedContactSub}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label={`${t.booking.copyNumber} ${CONTACT_INFO.phoneDisplay}`}
                    className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                      copiedPhone
                        ? 'border-[#1E7E48] bg-[#1E7E48] text-white'
                        : 'border-[#E9E2D9] bg-[#FAF8F5] text-[#211815] hover:border-[#A68158]'
                    }`}
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>{t.booking.copiedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                        <span>{t.booking.copyNumber}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Action Buttons: Phone, WhatsApp, Viber */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#EFE9E0] pt-3.5">
                  <a
                    href={CONTACT_INFO.phoneUrl}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#E9E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#211815] whitespace-nowrap transition-colors duration-150 hover:border-[#A68158] hover:bg-[#F3EFE9]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#A68158]" strokeWidth={1.8} />
                    <span>{t.booking.callLabel}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#1E7E48] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#176439]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                    <span>{t.booking.whatsappLabel}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.viberUrl}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#E9E2D9] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#211815] whitespace-nowrap transition-colors duration-150 hover:border-[#8E4A44] hover:text-[#8E4A44]"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 shrink-0 text-[#8E4A44]"
                      strokeWidth={1.8}
                    />
                    <span>{t.booking.viberLabel}</span>
                  </a>
                </div>
              </div>

              {/* Primary Email + Subtle Copy Button */}
              <div className="flex items-center justify-between gap-3 rounded-[20px] border border-[#E9E2D9] bg-white p-4">
                <a
                  href={CONTACT_INFO.emailUrl}
                  className="group flex min-w-0 flex-1 items-center gap-3.5 focus-visible:rounded-xl"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] text-[#A68158] ring-1 ring-[#E9E2D9]">
                    <Mail className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#211815]">
                      {t.booking.emailLabel}{' '}
                      <span className="font-normal text-[#6B605A]">
                        — {t.booking.emailSub}
                      </span>
                    </p>
                    <p className="mt-0.5 truncate text-[14.5px] font-medium text-[#4A423E] transition-colors group-hover:text-[#A68158]">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`${t.booking.copyEmail} ${CONTACT_INFO.email}`}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    copiedEmail
                      ? 'border-[#1E7E48] bg-[#1E7E48] text-white'
                      : 'border-[#E9E2D9] bg-[#FAF8F5] text-[#211815] hover:border-[#A68158]'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>{t.booking.copiedFeedback}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                      <span>{t.booking.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Fallback Fullscreen Calendly Link */}
              <a
                href={CONTACT_INFO.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 px-1 text-[13.5px] font-semibold text-[#8D6B46] underline decoration-[#A68158]/40 underline-offset-4 transition-colors hover:text-[#211815]"
              >
                <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                <span>{t.booking.calendlyFallback}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
              </a>
            </div>
          </div>

          {/* Right Column: Official Calendly Inline Widget */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[#E9E2D9] bg-white shadow-[0_20px_54px_-28px_rgba(33,24,21,0.14)]">
              {calendlyStatus === 'loading' && (
                <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 p-8 text-center">
                  <Calendar className="h-8 w-8 text-[#A68158]" strokeWidth={1.5} />
                  <p className="mt-3 text-sm font-medium text-[#4A423E]">
                    {t.booking.calendlyLoading}
                  </p>
                </div>
              )}

              {calendlyStatus === 'fallback' ? (
                <div className="flex min-h-[700px] flex-col items-center justify-center p-8 text-center">
                  <Calendar className="h-10 w-10 text-[#A68158]" strokeWidth={1.5} />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#211815]">
                    {t.booking.calendlyTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4A423E]">
                    {t.booking.paymentNotice}
                  </p>
                  <a
                    href={CONTACT_INFO.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A68158] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8D6B46]"
                  >
                    <span>{t.booking.calendlyFallback}</span>
                    <ExternalLink className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                </div>
              ) : (
                <div
                  ref={calendlyContainerRef}
                  aria-label={t.booking.calendlyTitle}
                  className="h-[700px] min-h-[700px] w-full min-w-[280px]"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
