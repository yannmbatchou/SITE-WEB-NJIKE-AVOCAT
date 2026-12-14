export type LanguageCode = 'fr' | 'en' | 'es' | 'de' | 'zh' | 'ar';

export type PageId = 'home' | 'presentation' | 'services' | 'contact';

export type ThemeMode = 'light' | 'dark';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface DomainItem {
  id: string;
  letter: string;
  title: string;
  summary: string;
  interventions: string[];
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export interface TrustPillar {
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
  context: string;
}

export interface EssentialServiceItem {
  key: 'conseil' | 'assistance' | 'defense' | 'representation';
  title: string;
  description: string;
}

export interface TranslationBundle {
  meta: {
    firmName: string;
    shortBrand: string;
    brochureLabel: string;
    fourPillars: string;
    mottoLines: [string, string, string];
    location: string;
    barAssociation: string;
    founderName: string;
    founderTitle: string;
    founderSubTitle: string;
  };
  nav: {
    home: string;
    presentation: string;
    services: string;
    contact: string;
    bookAppointment: string;
    themeToDark: string;
    themeToLight: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statDomains: string;
    statDomainsLabel: string;
    statValues: string;
    statValuesLabel: string;
    statSteps: string;
    statStepsLabel: string;
    statBar: string;
    statBarLabel: string;
    videoPreviewLabel: string;
  };
  homeSections: {
    essentialServicesTitle: string;
    essentialServices: EssentialServiceItem[];
    founderSectionTitle: string;
    founderBadge: string;
    founderQuote: string;
    domainsPreviewTitle: string;
    domainsPreviewSubtitle: string;
    viewAllServices: string;
    exploreDomain: string;
    valuesTitle: string;
    valuesSubtitle: string;
    trustTitle: string;
    trustSubtitle: string;
    clienteleTitle: string;
    clienteleSubtitle: string;
  };
  presentation: {
    heroOverline: string;
    heroTitle: string;
    heroSubtitle: string;
    videoBgLabel: string;
    videoPlayWithSound: string;
    videoBackToAmbient: string;
    videoPause: string;
    videoResume: string;
    privacyNote: string;
    section1Title: string;
    section1Paragraphs: string[];
    section2Title: string;
    section2Paragraphs: string[];
    galleryTitle: string;
    gallerySubtitle: string;
    galleryItems: GalleryItem[];
    conferenceTitle: string;
    conferenceSubtitle: string;
    conferenceCaption: string;
    methodTitle: string;
    methodSubtitle: string;
    commitmentsTitle: string;
    commitmentsSubtitle: string;
  };
  services: {
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    allDomainsFilter: string;
    interventionsTitle: string;
    consultThisDomain: string;
    whatsappThisDomain: string;
    noResults: string;
    resetSearch: string;
    corporateTitle: string;
    corporateIntro: string;
    corporateOutro: string;
  };
  contact: {
    heroTitle: string;
    heroSubtitle: string;
    directLinesTitle: string;
    directLinesSubtitle: string;
    callNow: string;
    chatWhatsApp: string;
    copyNumber: string;
    copiedFeedback: string;
    officeTitle: string;
    officeAddress: string;
    officeHoursLabel: string;
    officeHoursValue: string;
    officeBarLabel: string;
    openGoogleMaps: string;
    formTitle: string;
    formSubtitle: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldEmailOrPhone: string;
    fieldEmailOrPhonePlaceholder: string;
    fieldClientType: string;
    clientTypesOptions: string[];
    fieldDomain: string;
    fieldMessage: string;
    fieldMessagePlaceholder: string;
    submitButton: string;
    sendViaWhatsApp: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    newRequestButton: string;
  };
  whatsapp: {
    promptBubble: string;
    panelTitle: string;
    panelSubtitle: string;
    line1Label: string;
    line2Label: string;
    callAction: string;
    messageAction: string;
    quickMsgPlaceholder: string;
    sendQuickMsg: string;
    defaultGreeting: string;
  };
  footer: {
    brandSummary: string;
    rights: string;
    navigationTitle: string;
    contactsTitle: string;
    confidentialityNotice: string;
  };
  seo: {
    keywords: string;
    homeTitle: string;
    homeDescription: string;
    presentationTitle: string;
    presentationDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  content: {
    values: ValueItem[];
    domains: DomainItem[];
    corporateServices: string[];
    methodIntro: string;
    methodSteps: MethodStep[];
    commitmentsIntro: string;
    commitments: string[];
    trustPillars: TrustPillar[];
    clienteleIntro: string;
    clienteleList: string[];
  };
}
