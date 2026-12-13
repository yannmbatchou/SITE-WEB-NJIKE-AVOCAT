import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LanguageCode, PageId, ThemeMode, TranslationBundle } from '../types';
import { LANGUAGES } from '../data/i18n';
import { FIRM_CONTACTS } from '../constants/contacts';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  t: TranslationBundle;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  t,
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navItems: { id: PageId; href: string; label: string }[] = [
    { id: 'home', href: '/', label: t.nav.home },
    { id: 'presentation', href: '/presentation', label: t.nav.presentation },
    { id: 'services', href: '/services', label: t.nav.services },
    { id: 'contact', href: '/contact', label: t.nav.contact },
  ];

  const activeLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/92 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#080D1F]/92">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex min-w-0 items-center gap-2 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25358B] rounded-md sm:shrink-0 sm:gap-3"
        >
          <span className="flex h-8 w-14 shrink-0 items-center justify-center overflow-hidden rounded border border-slate-200 bg-white px-1 py-0.5 sm:h-10 sm:w-24 dark:border-slate-700">
            <img
              src={FIRM_CONTACTS.logoPath}
              alt={t.meta.firmName}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-serif text-[11px] leading-[1.15] font-bold tracking-normal text-[#25358B] dark:text-white min-[400px]:text-xs sm:whitespace-nowrap sm:text-sm sm:tracking-wide lg:text-base xl:text-lg">
            {t.meta.shortBrand}
          </span>
        </a>

        {/* Zone 2: 4 Primary Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Navigation principale">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25358B] rounded ${
                  isActive
                    ? 'text-[#25358B] font-semibold dark:text-white'
                    : 'text-slate-600 hover:text-[#25358B] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#25358B] dark:bg-[#6B82FF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector, Theme Toggle, Primary CTA & Mobile 3-Bar Menu Button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label={t.nav.languageLabel}
              aria-expanded={langMenuOpen}
              className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#25358B]/40 hover:text-[#25358B] whitespace-nowrap shrink-0 sm:h-10 sm:gap-1.5 sm:px-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500"
            >
              <Globe className="h-3.5 w-3.5 text-[#25358B] dark:text-[#7E94FF]" />
              <span>{activeLang.shortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${langMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute end-0 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-[#0F1733]"
                >
                  {LANGUAGES.map((langOption) => {
                    const selected = langOption.code === language;
                    return (
                      <button
                        key={langOption.code}
                        type="button"
                        onClick={() => {
                          onChangeLanguage(langOption.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-medium transition-colors ${
                          selected
                            ? 'bg-[#25358B]/10 text-[#25358B] font-semibold dark:bg-[#25358B]/30 dark:text-white'
                            : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span>{langOption.nativeLabel}</span>
                        <span className="text-[11px] text-slate-400 dark:text-slate-400">
                          {langOption.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            title={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#25358B]/40 hover:text-[#25358B] shrink-0 sm:h-10 sm:w-10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Primary CTA (Desktop) */}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden lg:inline-flex h-10 items-center justify-center rounded-lg bg-[#25358B] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#192463] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25358B] focus-visible:ring-offset-2 dark:bg-[#3348B8] dark:hover:bg-[#25358B]"
          >
            {t.nav.bookAppointment}
          </button>

          {/* Mobile 3-Bar Square Hamburger Button (Top Right) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-[#25358B] transition-colors hover:border-[#25358B] hover:bg-white md:hidden shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer from Header */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Menu mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white shadow-lg md:hidden dark:border-slate-800 dark:bg-[#080D1F]"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#25358B]/10 text-[#25358B] font-semibold dark:bg-[#25358B]/30 dark:text-white'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-2 flex h-11 w-full items-center justify-center rounded-lg bg-[#25358B] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#192463]"
              >
                {t.nav.bookAppointment}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
