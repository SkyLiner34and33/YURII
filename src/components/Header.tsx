import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../constants/assets';
import { LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { Language, TranslationContent } from '../i18n/types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationContent;
  onBookClick: () => void;
}

export function Header({ language, onLanguageChange, t, onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#servizi', label: t.nav.services },
    { href: '#chi-sono', label: t.nav.about },
    { href: '#come-funziona', label: t.nav.howItWorks },
    { href: '#faq', label: t.nav.faq },
    { href: '#contatti', label: t.nav.contacts },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9E2D9] bg-[#FAF8F5]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#211815] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF8F5]"
      >
        {t.meta.skipToContent}
      </a>

      <div className="mx-auto flex h-15 max-w-[1220px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:h-19 lg:gap-8 lg:px-8">
        {/* Left: VK Emblem + Wordmark */}
        <a
          href="#top"
          className="group flex min-w-0 shrink items-center gap-2 focus-visible:rounded-xl sm:shrink-0 sm:gap-3"
          aria-label={`${CONTACT_INFO.brandName} — ${t.meta.brandSubtitle}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#211815] ring-1 ring-[#211815]/10 sm:h-11 sm:w-11">
            <img
              src={BRAND_ASSETS.logo}
              alt="VK Logo"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-serif text-[1.02rem] font-semibold tracking-[-0.01em] text-[#211815] sm:text-[1.2rem]">
              {CONTACT_INFO.brandName}
            </span>
            <span className="truncate text-[10px] font-medium tracking-[0.03em] text-[#6B605A] sm:text-[11px] sm:tracking-[0.04em]">
              {t.meta.brandSubtitle}
            </span>
          </span>
        </a>

        {/* Center: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#4A423E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#211815] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#A68158] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: 4-Language Switcher + Primary CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div
            role="group"
            aria-label={t.nav.languageSelectorLabel}
            className="inline-flex items-center rounded-full border border-[#E9E2D9] bg-white p-0.5 shadow-2xs"
          >
            {SUPPORTED_LANGUAGES.map((langCode) => {
              const isActive = language === langCode;
              return (
                <button
                  key={langCode}
                  type="button"
                  onClick={() => onLanguageChange(langCode)}
                  aria-pressed={isActive}
                  className={`min-h-[28px] rounded-full px-1.5 text-[10.5px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-150 sm:min-h-[30px] sm:px-3 sm:text-xs ${
                    isActive
                      ? 'bg-[#211815] text-[#FAF8F5]'
                      : 'text-[#5D534D] hover:text-[#211815]'
                  }`}
                >
                  {LANGUAGE_LABELS[langCode]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden min-h-[40px] items-center justify-center rounded-full bg-[#A68158] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-colors duration-150 hover:bg-[#8D6B46] sm:inline-flex"
          >
            {t.nav.bookCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? t.meta.closeMenuLabel : t.meta.openMenuLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E9E2D9] bg-white text-[#211815] transition-colors hover:bg-[#F3EFE9] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.7} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E9E2D9] bg-[#FAF8F5] px-4 pt-3 pb-5 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-medium text-[#211815] transition-colors hover:bg-[#F3EFE9]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#A68158] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8D6B46]"
            >
              {t.hero.primaryCta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
