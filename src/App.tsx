import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LegalModal } from './components/LegalModal';
import { LocationAndFooter } from './components/LocationAndFooter';
import { MobileBottomDock } from './components/MobileBottomDock';
import { ServicesSection } from './components/ServicesSection';
import { TRANSLATIONS } from './i18n/translations';
import { Language, LegalDocType, ServiceCategoryId } from './i18n/types';
import { resolveInitialLanguage, ServiceFilter } from './utils/siteLogic';

const LANGUAGE_STORAGE_KEY = 'vk_consulting_lang';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'it';
    try {
      return resolveInitialLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
    } catch {
      return 'it';
    }
  });

  const [activeServiceFilter, setActiveServiceFilter] = useState<ServiceFilter>('all');
  const [expandedMobileService, setExpandedMobileService] = useState<ServiceCategoryId | null>(
    'linguistic',
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage failures in private browsing / sandboxed iframes
    }
  }, [language, t.htmlLang]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryFromQuickBar = (categoryId: ServiceCategoryId) => {
    setActiveServiceFilter(categoryId);
    setExpandedMobileService(categoryId);
    scrollToSection('servizi');
  };

  const handleToggleMobileCategory = (categoryId: ServiceCategoryId) => {
    setExpandedMobileService((prev) => (prev === categoryId ? null : categoryId));
  };

  const handleShowToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#4A423E]">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        onBookClick={() => scrollToSection('prenota')}
      />

      <main id="main-content">
        <HeroSection
          t={t}
          activeServiceFilter={activeServiceFilter}
          onSelectCategoryFromQuickBar={handleSelectCategoryFromQuickBar}
          onBookClick={() => scrollToSection('prenota')}
        />

        <ServicesSection
          t={t}
          activeFilter={activeServiceFilter}
          onFilterChange={setActiveServiceFilter}
          expandedMobileId={expandedMobileService}
          onToggleMobileCategory={handleToggleMobileCategory}
          onBookClick={() => scrollToSection('prenota')}
        />

        <AboutSection t={t} />

        <HowItWorksSection t={t} />

        <BookingSection t={t} onCopySuccess={handleShowToast} />

        <FaqSection t={t} />
      </main>

      <LocationAndFooter
        t={t}
        onOpenLegalModal={setLegalDoc}
        onCopySuccess={handleShowToast}
      />

      <MobileBottomDock t={t} onBookClick={() => scrollToSection('prenota')} />

      <LegalModal docType={legalDoc} t={t} onClose={() => setLegalDoc(null)} />

      {/* Polite Toast Feedback (e.g., Viber Number Copied) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#211815] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] shadow-xl md:bottom-6"
        >
          <span className="inline-flex items-center gap-2">
            <Check className="h-4 w-4 text-[#A68158]" strokeWidth={2.2} />
            <span>{toastMessage}</span>
          </span>
        </div>
      )}
    </div>
  );
}
