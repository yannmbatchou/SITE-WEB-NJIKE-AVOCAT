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

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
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
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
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

  // Sync document language and RTL/LTR direction
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = langMeta.dir;
    try {
      localStorage.setItem('njike_lang', language);
    } catch {
      // ignore
    }
  }, [language, langMeta.dir]);

  // Sync URL hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, domainId?: string) => {
    setSelectedDomainId(domainId);
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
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
