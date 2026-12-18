export type Language = 'it' | 'ua' | 'en' | 'ru';

export type ServiceCategoryId =
  | 'linguistic'
  | 'fiscal'
  | 'property'
  | 'work'
  | 'pension'
  | 'immigration';

export type LegalDocType = 'privacy' | 'cookie';

export interface ServiceCategory {
  id: ServiceCategoryId;
  shortLabel: string;
  title: string;
  summary: string;
  items: string[];
}

export interface TrustMetric {
  value: string;
  label: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  body: string;
}

export interface TranslationContent {
  htmlLang: string;
  meta: {
    brandSubtitle: string;
    skipToContent: string;
    closeLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  nav: {
    services: string;
    about: string;
    howItWorks: string;
    faq: string;
    contacts: string;
    bookCta: string;
    languageSelectorLabel: string;
  };
  mobileDock: {
    whatsapp: string;
    book: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    formatStudio: string;
    formatZoom: string;
    formatMeet: string;
    portraitCaptionPill: string;
    portraitAlt: string;
  };
  quickSelector: {
    title: string;
    subtitle: string;
  };
  trust: TrustMetric[];
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    allTab: string;
    whatsappAction: string;
    bookAction: string;
    whatsappPrefillPrefix: string;
    categories: ServiceCategory[];
  };
  about: {
    kicker: string;
    heading: string;
    portraitAlt: string;
    paragraphs: string[];
    highlights: string[];
  };
  howItWorks: {
    kicker: string;
    heading: string;
    subheading: string;
    steps: ProcessStep[];
    studioBannerTitle: string;
    studioBannerCaption: string;
    studioBannerTag: string;
    studioPhotoAlt: string;
  };
  booking: {
    kicker: string;
    heading: string;
    subheading: string;
    pricingTitle: string;
    priceValue: string;
    durationLabel: string;
    modesLabel: string;
    modesValue: string;
    paymentNotice: string;
    reschedulePolicy: string;
    contactsHeading: string;
    unifiedContactTitle: string;
    unifiedContactSub: string;
    callLabel: string;
    whatsappLabel: string;
    whatsappSub: string;
    viberLabel: string;
    viberSub: string;
    copyNumber: string;
    copyEmail: string;
    copiedFeedback: string;
    emailLabel: string;
    emailSub: string;
    calendlyFallback: string;
    calendlyTitle: string;
    calendlyLoading: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  location: {
    kicker: string;
    heading: string;
    addressLabel: string;
    addressValue: string;
    landmarkNote: string;
    hoursLabel: string;
    hoursValue: string;
    directContactsLabel: string;
    openMapsCta: string;
    entranceCaption: string;
    entranceAlt: string;
    mapTitle: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactsTitle: string;
    legalEntityLine: string;
    vatPlaceholder: string;
    pecPlaceholder: string;
    privacyPolicy: string;
    cookiePolicy: string;
    copyright: string;
  };
  legal: {
    privacyTitle: string;
    cookieTitle: string;
    lastUpdated: string;
    privacySections: LegalSection[];
    cookieSections: LegalSection[];
  };
}
