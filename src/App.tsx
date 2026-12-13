import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LanguageCode, PageId, ThemeMode } from './types';
import { LANGUAGES, TRANSLATIONS } from './data/i18n';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { HomePage } from './pages/HomePage';
import { PresentationPage } from './pages/PresentationPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = ['home', 'presentation', 'services', 'contact'];

const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  presentation: '/presentation',
  services: '/services',
  contact: '/contact',
};

function getPageFromLocation(): PageId {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/presentation') return 'presentation';
  if (path === '/services') return 'services';
  if (path === '/contact') return 'contact';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem('njike_lang') as LanguageCode;
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // ignore storage errors
  }
  return 'fr';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('njike_theme') as ThemeMode;
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromLocation);
  const [language, setLanguage] = useState<LanguageCode>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedDomainId, setSelectedDomainId] = useState<string | undefined>(undefined);

  const t = TRANSLATIONS[language];
  const langMeta = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('njike_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Sync document language, direction, and dynamic SEO tags
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = langMeta.dir;
    try {
      localStorage.setItem('njike_lang', language);
    } catch {
      // ignore
    }

    const pageTitles: Record<PageId, string> = {
      home: `${t.meta.firmName} — ${t.meta.barAssociation}`,
      presentation: `${t.nav.presentation} | ${t.meta.firmName}`,
      services: `${t.nav.services} | ${t.meta.firmName}`,
      contact: `${t.nav.contact} | ${t.meta.firmName}`,
    };

    const pageDescriptions: Record<PageId, string> = {
      home: `${t.meta.firmName}, ${t.meta.barAssociation}. ${t.meta.fourPillars} — ${t.meta.location}.`,
      presentation: t.presentation.heroSubtitle,
      services: t.services.heroSubtitle,
      contact: t.contact.heroSubtitle,
    };

    const activeTitle = pageTitles[currentPage];
    const activeDesc = pageDescriptions[currentPage];
    const canonicalUrl = `https://cabinetrodriguenjike.com${PAGE_PATHS[currentPage]}`;

    document.title = activeTitle;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMetaContent('meta[name="description"]', activeDesc);
    setMetaContent('meta[property="og:title"]', activeTitle);
    setMetaContent('meta[property="og:description"]', activeDesc);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', activeTitle);
    setMetaContent('meta[name="twitter:description"]', activeDesc);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);
  }, [language, langMeta.dir, currentPage, t]);

  // Sync URL path & browser back/forward navigation
  useEffect(() => {
    const onLocationChange = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const handleNavigate = (page: PageId, domainId?: string) => {
    setSelectedDomainId(domainId);
    setCurrentPage(page);
    const targetPath = PAGE_PATHS[page];
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-slate-900 transition-colors duration-200 dark:bg-[#080D1F] dark:text-slate-100">
      <Navbar
        currentPage={currentPage}
        onNavigate={(p) => handleNavigate(p)}
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        t={t}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${language}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && <HomePage t={t} onNavigate={handleNavigate} />}
            {currentPage === 'presentation' && (
              <PresentationPage t={t} onNavigate={(p) => handleNavigate(p)} />
            )}
            {currentPage === 'services' && (
              <ServicesPage
                t={t}
                initialDomainId={selectedDomainId}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === 'contact' && (
              <ContactPage t={t} initialDomainId={selectedDomainId} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={(p) => handleNavigate(p)} t={t} />
      <WhatsAppWidget t={t} />
    </div>
  );
}
