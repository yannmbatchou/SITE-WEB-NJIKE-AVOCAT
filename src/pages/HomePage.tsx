import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Landmark,
  Play,
  Scale,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId, TranslationBundle } from '../types';
import { FIRM_CONTACTS } from '../constants/contacts';

interface HomePageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId, domainId?: string) => void;
}

const HERO_SLIDES = [
  '/assets/processed/clean_3_serment.jpg',
  '/assets/processed/clean_14_supreme.jpg',
  '/assets/processed/clean_11_barre_hero.jpg',
  '/assets/processed/home_robe_courtyard.jpg',
  '/assets/processed/home_veste_noir.jpg',
  '/assets/processed/home_grey_suit.jpg',
];

const FOUNDER_LEFT_SLIDES = [
  '/assets/processed/home_robe_cutout_front.jpg',
  '/assets/processed/clean_14_supreme.jpg',
  '/assets/processed/home_robe_courtyard.jpg',
  '/assets/processed/clean_13_culture.jpg',
];

const FOUNDER_RIGHT_SLIDES = [
  '/assets/processed/home_robe_cutout_side.jpg',
  '/assets/processed/home_veste_noir.jpg',
  '/assets/processed/home_grey_suit.jpg',
  '/assets/processed/clean_22_palms.jpg',
];

export const HomePage: React.FC<HomePageProps> = ({ t, onNavigate }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [founderSlide, setFounderSlide] = useState(0);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    const founderTimer = setInterval(() => {
      setFounderSlide((prev) => (prev + 1) % FOUNDER_LEFT_SLIDES.length);
    }, 5000);
    return () => {
      clearInterval(heroTimer);
      clearInterval(founderTimer);
    };
  }, []);

  return (
    <div className="space-y-20 pb-20 sm:space-y-28 sm:pb-28">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-14 dark:border-slate-800 dark:bg-[#0B1126] sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div className="space-y-6">
                {/* Unboxed metadata kicker */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
                  <span>{t.meta.brochureLabel}</span>
                </div>

                {/* Main Institutional Headline */}
                <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
                  <span className="block">{t.meta.mottoLines[0]}</span>
                  <span className="block text-[#25358B] dark:text-[#8CA2FF]">
                    {t.meta.mottoLines[1]}
                  </span>
                  <span className="block">{t.meta.mottoLines[2]}</span>
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-[#25358B] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#192463] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25358B] focus-visible:ring-offset-2 dark:bg-[#3348B8] dark:hover:bg-[#25358B]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#25358B] hover:text-[#25358B] whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#8CA2FF] dark:hover:text-white"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </button>
                </div>
              </div>

              {/* Subtle Virtual Video Link Row */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate('presentation')}
                  className="group inline-flex items-center gap-3 text-start text-sm font-medium text-slate-700 transition-colors hover:text-[#25358B] dark:text-slate-300 dark:hover:text-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25358B]/10 text-[#25358B] transition-transform duration-200 group-hover:scale-105 dark:bg-[#25358B]/30 dark:text-[#8CA2FF]">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                  <span>{t.hero.videoPreviewLabel}</span>
                </button>

                <div className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {FIRM_CONTACTS.primaryPhoneIntl} · {FIRM_CONTACTS.secondaryPhoneIntl}
                </div>
              </div>
            </motion.div>

            {/* Hero Right Visual Anchor — Auto-Animated Slideshow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col lg:col-span-5"
            >
              <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={HERO_SLIDES[activeSlide]}
                    src={HERO_SLIDES[activeSlide]}
                    alt={`${t.meta.founderName} — ${t.meta.barAssociation} (${t.meta.location})`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1F]/90 via-[#080D1F]/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-medium uppercase tracking-widest text-blue-200">
                    {t.meta.barAssociation}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-white">
                    {t.meta.founderName}
                  </p>

                  {/* Slide Selector Buttons */}
                  <div className="mt-4 flex items-center gap-2">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Portrait ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeSlide === idx
                            ? 'w-8 bg-white'
                            : 'w-3 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-Column Institutional Key Strip below Hero Split */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4 dark:border-slate-800">
            <div className="space-y-1">
              <div className="font-serif text-3xl font-semibold text-[#25358B] tabular-nums dark:text-[#8CA2FF]">
                {t.hero.statDomains}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.statDomainsLabel}
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-serif text-3xl font-semibold text-[#25358B] tabular-nums dark:text-[#8CA2FF]">
                {t.hero.statValues}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.statValuesLabel}
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-serif text-3xl font-semibold text-[#25358B] tabular-nums dark:text-[#8CA2FF]">
                {t.hero.statSteps}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.statStepsLabel}
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-serif text-3xl font-semibold text-[#25358B] dark:text-[#8CA2FF]">
                {t.hero.statBar}
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.hero.statBarLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. FOUR ESSENTIAL SERVICES HORIZONTAL FRAMES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">
            {t.homeSections.essentialServicesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.homeSections.essentialServices.map((service, idx) => {
            const IconComponent =
              service.key === 'conseil'
                ? Scale
                : service.key === 'assistance'
                ? Handshake
                : service.key === 'defense'
                ? Shield
                : Landmark;
            return (
              <motion.button
                key={service.key}
                type="button"
                onClick={() => onNavigate('services')}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-start shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25358B]/50 hover:shadow-md dark:border-slate-800 dark:bg-[#0E1530] dark:hover:border-[#6B82FF]/50"
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25358B]/10 text-[#25358B] transition-colors group-hover:bg-[#25358B] group-hover:text-white dark:bg-[#25358B]/30 dark:text-[#8CA2FF] dark:group-hover:bg-[#3348B8] dark:group-hover:text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-semibold text-slate-900 transition-colors group-hover:text-[#25358B] dark:text-white dark:group-hover:text-[#8CA2FF]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 2. FOUNDER & INSTITUTIONAL AUTHORITY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 items-start gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={FOUNDER_LEFT_SLIDES[founderSlide]}
                    src={FOUNDER_LEFT_SLIDES[founderSlide]}
                    alt={`${t.meta.founderName} — ${t.meta.barAssociation}`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
              <div className="relative mt-6 aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={FOUNDER_RIGHT_SLIDES[founderSlide]}
                    src={FOUNDER_RIGHT_SLIDES[founderSlide]}
                    alt={`${t.meta.founderName} — ${t.meta.firmName}`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-700">
              <img
                src={FIRM_CONTACTS.logoPath}
                alt={t.meta.firmName}
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
                {t.homeSections.founderBadge}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
                {t.homeSections.founderSectionTitle}
              </h2>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              <p>{t.presentation.section1Paragraphs[0]}</p>
              <p>{t.presentation.section1Paragraphs[2]}</p>
            </div>

            {/* Editorial Pull Quote with Top/Bottom Hairlines */}
            <blockquote className="border-y border-slate-200 py-5 font-serif text-xl italic leading-relaxed text-slate-800 dark:border-slate-800 dark:text-slate-200 sm:text-2xl">
              « {t.homeSections.founderQuote} »
            </blockquote>

            <div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-white">{t.meta.founderName}</p>
              <p>{t.meta.founderTitle}</p>
              <p>{t.meta.founderSubTitle}</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('presentation')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#25358B] transition-colors hover:text-[#192463] dark:text-[#8CA2FF] dark:hover:text-white"
              >
                <span>{t.nav.presentation}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS OVERVIEW (A-I) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              {t.homeSections.domainsPreviewTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.homeSections.domainsPreviewSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#25358B] whitespace-nowrap shrink-0 transition-colors hover:text-[#192463] dark:text-[#8CA2FF] dark:hover:text-white"
          >
            <span>{t.homeSections.viewAllServices}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.content.domains.map((domain, idx) => (
            <motion.button
              key={domain.id}
              type="button"
              onClick={() => onNavigate('services', domain.id)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25358B]/50 hover:shadow-md dark:border-slate-800 dark:bg-[#0E1530] dark:hover:border-[#6B82FF]/50"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#25358B] dark:text-[#8CA2FF]">
                  <span>{domain.letter}.</span>
                  <span className="tabular-nums text-slate-400 dark:text-slate-500">
                    {String(domain.interventions.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-slate-900 transition-colors group-hover:text-[#25358B] dark:text-white dark:group-hover:text-[#8CA2FF]">
                  {domain.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 line-clamp-3 dark:text-slate-300">
                  {domain.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#25358B] dark:text-[#8CA2FF]">
                <span>{t.homeSections.exploreDomain}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0B1126] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              {t.homeSections.valuesTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.homeSections.valuesSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {t.content.values.map((val, idx) => (
              <div key={val.title} className="space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="text-xs font-semibold text-[#25358B] tabular-nums dark:text-[#8CA2FF]">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY TRUST US & CLIENTELE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Why Trust Us */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
                <ShieldCheck className="h-4 w-4" />
                <span>{t.meta.shortBrand}</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
                {t.homeSections.trustTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {t.homeSections.trustSubtitle}
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {t.content.trustPillars.map((pillar, idx) => (
                <div key={pillar.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="w-8 shrink-0 text-xs font-semibold text-[#25358B] tabular-nums dark:text-[#8CA2FF]">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-sans text-base font-semibold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Clientele */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0E1530]">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
                <Users className="h-4 w-4" />
                <span>{t.homeSections.clienteleTitle}</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                {t.content.clienteleIntro}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {t.homeSections.clienteleSubtitle}
              </p>

              <ul className="mt-6 space-y-3">
                {t.content.clienteleList.map((client) => (
                  <li key={client} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25358B] dark:text-[#8CA2FF]" />
                    <span>{client}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25358B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#192463] dark:bg-[#3348B8] dark:hover:bg-[#25358B]"
                >
                  <Scale className="h-4 w-4" />
                  <span>{t.hero.primaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
