import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';
import { LegalDocType, TranslationContent } from '../i18n/types';
import { copyTextWithFallback } from '../utils/siteLogic';

interface LocationAndFooterProps {
  t: TranslationContent;
  onOpenLegalModal: (docType: LegalDocType) => void;
  onCopySuccess: (message: string) => void;
}

export function LocationAndFooter({
  t,
  onOpenLegalModal,
  onCopySuccess,
}: LocationAndFooterProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const navLinks = [
    { href: '#servizi', label: t.nav.services },
    { href: '#chi-sono', label: t.nav.about },
    { href: '#come-funziona', label: t.nav.howItWorks },
    { href: '#prenota', label: t.nav.bookCta },
    { href: '#faq', label: t.nav.faq },
    { href: '#contatti', label: t.nav.contacts },
  ];

  const handleCopy = async (field: 'phone' | 'email', value: string) => {
    await copyTextWithFallback(value);
    setCopiedField(field);
    onCopySuccess(t.booking.copiedFeedback);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2400);
  };

  return (
    <>
      {/* Location Section (#contatti) */}
      <section
        id="contatti"
        className="border-t border-[#E9E2D9] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8E4A44] uppercase">
              {t.location.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[2.1rem] font-semibold leading-[1.12] text-[#211815] sm:text-[2.65rem]">
              {t.location.heading}
            </h2>
          </div>

          {/* 3-Part Responsive Location Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Part 1: Address, Hours & Unified Direct Contacts */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E9E2D9] bg-[#FAF8F5] p-6 sm:p-7 lg:col-span-4">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8E4A44] uppercase">
                    {t.location.addressLabel}
                  </p>
                  <p className="mt-2 flex items-start gap-2.5 text-[16px] font-semibold leading-snug text-[#211815]">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#A68158]"
                      strokeWidth={1.7}
                    />
                    <span>{t.location.addressValue}</span>
                  </p>
                  <p className="mt-2 pl-7 text-[14px] leading-relaxed text-[#4A423E]">
                    {t.location.landmarkNote}
                  </p>
                </div>

                <div className="border-t border-[#E9E2D9] pt-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8E4A44] uppercase">
                    {t.location.hoursLabel}
                  </p>
                  <p className="mt-2 flex items-start gap-2.5 text-[14.5px] font-medium text-[#211815]">
                    <Clock
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A68158]"
                      strokeWidth={1.7}
                    />
                    <span>{t.location.hoursValue}</span>
                  </p>
                </div>

                {/* Unified Contact Details (+39 338 811 8305 + Email) */}
                <div className="border-t border-[#E9E2D9] pt-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8E4A44] uppercase">
                    {t.location.directContactsLabel}
                  </p>

                  <div className="mt-2.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={CONTACT_INFO.phoneUrl}
                        className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#211815] tabular-nums transition-colors hover:text-[#A68158]"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-[#A68158]"
                          strokeWidth={1.7}
                        />
                        <span>{CONTACT_INFO.phoneDisplay}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', CONTACT_INFO.phoneDisplay)}
                        aria-label={`${t.booking.copyNumber} ${CONTACT_INFO.phoneDisplay}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9E2D9] bg-white text-[#4A423E] transition-colors hover:border-[#A68158] hover:text-[#211815]"
                      >
                        {copiedField === 'phone' ? (
                          <Check className="h-3.5 w-3.5 text-[#1E7E48]" strokeWidth={2} />
                        ) : (
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pl-6 text-xs font-semibold">
                      <a
                        href={CONTACT_INFO.phoneUrl}
                        className="text-[#4A423E] underline decoration-[#D8CEC2] underline-offset-3 transition-colors hover:text-[#211815]"
                      >
                        {t.booking.callLabel}
                      </a>
                      <span aria-hidden="true" className="text-[#CFC4B7]">
                        ·
                      </span>
                      <a
                        href={CONTACT_INFO.whatsappBaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1E7E48] underline decoration-[#1E7E48]/35 underline-offset-3 transition-colors hover:text-[#176439]"
                      >
                        {t.booking.whatsappLabel}
                      </a>
                      <span aria-hidden="true" className="text-[#CFC4B7]">
                        ·
                      </span>
                      <a
                        href={CONTACT_INFO.viberUrl}
                        className="text-[#8E4A44] underline decoration-[#8E4A44]/35 underline-offset-3 transition-colors hover:text-[#211815]"
                      >
                        {t.booking.viberLabel}
                      </a>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <a
                        href={CONTACT_INFO.emailUrl}
                        className="inline-flex min-w-0 items-center gap-2 text-[14px] font-medium text-[#4A423E] transition-colors hover:text-[#211815]"
                      >
                        <Mail
                          className="h-4 w-4 shrink-0 text-[#A68158]"
                          strokeWidth={1.7}
                        />
                        <span className="truncate">{CONTACT_INFO.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', CONTACT_INFO.email)}
                        aria-label={`${t.booking.copyEmail} ${CONTACT_INFO.email}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9E2D9] bg-white text-[#4A423E] transition-colors hover:border-[#A68158] hover:text-[#211815]"
                      >
                        {copiedField === 'email' ? (
                          <Check className="h-3.5 w-3.5 text-[#1E7E48]" strokeWidth={2} />
                        ) : (
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={CONTACT_INFO.googleMapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#A68158] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8D6B46]"
                >
                  <span>{t.location.openMapsCta}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                </a>
              </div>
            </div>

            {/* Part 2: Portico Entrance Visual Helper */}
            <figure className="flex flex-col overflow-hidden rounded-3xl border border-[#E9E2D9] bg-[#FAF8F5] lg:col-span-4">
              <div className="aspect-[4/3] w-full flex-1 overflow-hidden bg-[#F3EFE9]">
                <img
                  src={BRAND_ASSETS.officeEntrance}
                  alt={t.location.entranceAlt}
                  className="h-full w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="border-t border-[#E9E2D9] px-5 py-4 text-[13.5px] leading-relaxed text-[#4A423E]">
                {t.location.entranceCaption}
              </figcaption>
            </figure>

            {/* Part 3: Interactive Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-[#E9E2D9] bg-[#FAF8F5] lg:col-span-4">
              <iframe
                title={t.location.mapTitle}
                src={CONTACT_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Espresso Footer (#211815 — matches VK logo background) */}
      <footer className="bg-[#211815] pt-14 pb-24 text-[#E6DDD3] md:pb-12">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            {/* Left: Seamlessly Blended VK Logo + Tagline */}
            <div className="md:col-span-5">
              <a
                href="#top"
                aria-label={`${CONTACT_INFO.brandName} — ${t.meta.brandSubtitle}`}
                className="inline-block focus-visible:rounded-xl"
              >
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Viktoriya Kokolska — Consulenza Internazionale"
                  className="h-[148px] w-[148px] object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="mt-4 max-w-sm text-[14px] leading-[1.7] tracking-[0.01em] text-[#CFC3B6]">
                {t.footer.tagline}
              </p>
            </div>

            {/* Center: Quick Navigation Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C9A276] uppercase">
                {t.footer.quickLinksTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#E6DDD3] transition-colors hover:text-[#C9A276]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Unified Contact Summary */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C9A276] uppercase">
                {t.footer.contactsTitle}
              </h3>
              <ul className="mt-4 space-y-3.5 text-[14.5px]">
                <li className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <a
                      href={CONTACT_INFO.phoneUrl}
                      className="inline-flex items-center gap-2.5 font-medium text-[#E6DDD3] transition-colors hover:text-white"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#C9A276]"
                        strokeWidth={1.7}
                      />
                      <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', CONTACT_INFO.phoneDisplay)}
                      aria-label={`${t.booking.copyNumber} ${CONTACT_INFO.phoneDisplay}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#CFC3B6] transition-colors hover:border-[#C9A276] hover:text-white"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-[#34A867]" strokeWidth={2} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-6 text-xs text-[#CFC3B6]">
                    <a
                      href={CONTACT_INFO.phoneUrl}
                      className="transition-colors hover:text-white"
                    >
                      {t.booking.callLabel}
                    </a>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <a
                      href={CONTACT_INFO.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5ED18F] transition-colors hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>{t.booking.whatsappLabel}</span>
                    </a>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <a
                      href={CONTACT_INFO.viberUrl}
                      className="transition-colors hover:text-[#C9A276]"
                    >
                      {t.booking.viberLabel}
                    </a>
                  </div>
                </li>

                <li className="flex items-center gap-2">
                  <a
                    href={CONTACT_INFO.emailUrl}
                    className="inline-flex items-center gap-2.5 text-[#E6DDD3] transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#C9A276]" strokeWidth={1.7} />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', CONTACT_INFO.email)}
                    aria-label={`${t.booking.copyEmail} ${CONTACT_INFO.email}`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#CFC3B6] transition-colors hover:border-[#C9A276] hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-[#34A867]" strokeWidth={2} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                    )}
                  </button>
                </li>

                <li className="flex items-start gap-2.5 text-[#CFC3B6]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A276]"
                    strokeWidth={1.7}
                  />
                  <span>{t.location.addressValue}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Future Tax Bar */}
          <div className="border-t border-white/12 pt-6 text-[13px] leading-relaxed text-[#B9ACA0]">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1">
                <p>{t.footer.legalEntityLine}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#CFC3B6]">
                  {/* <!-- PLACEHOLDER P.IVA 2027 --> */}
                  <span>{t.footer.vatPlaceholder}</span>
                  <span aria-hidden="true" className="text-white/25">
                    |
                  </span>
                  {/* <!-- PLACEHOLDER PEC 2027 --> */}
                  <span>{t.footer.pecPlaceholder}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('privacy')}
                  className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  {t.footer.privacyPolicy}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('cookie')}
                  className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  {t.footer.cookiePolicy}
                </button>
              </div>
            </div>

            <p className="mt-4 text-[12.5px] text-[#9E9185]">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
