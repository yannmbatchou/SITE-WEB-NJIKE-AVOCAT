import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Handshake,
  Landmark,
  MessageCircle,
  Scale,
  Search,
  Shield,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PageId, TranslationBundle } from '../types';
import { FIRM_CONTACTS, buildWhatsAppUrl } from '../constants/contacts';

interface ServicesPageProps {
  t: TranslationBundle;
  initialDomainId?: string;
  onNavigate: (page: PageId, domainId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  t,
  initialDomainId,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomainId, setSelectedDomainId] = useState<string>(
    initialDomainId || 'all'
  );

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return t.content.domains.filter((domain) => {
      if (selectedDomainId !== 'all' && domain.id !== selectedDomainId) {
        return false;
      }
      if (!q) return true;
      const inTitle = domain.title.toLowerCase().includes(q);
      const inSummary = domain.summary.toLowerCase().includes(q);
      const inInterventions = domain.interventions.some((item) =>
        item.toLowerCase().includes(q)
      );
      return inTitle || inSummary || inInterventions;
    });
  }, [t.content.domains, selectedDomainId, searchQuery]);

  return (
    <div className="space-y-16 pb-20 sm:space-y-20 sm:pb-28">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-white pt-12 pb-10 dark:border-slate-800 dark:bg-[#0B1126] sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
              {t.meta.firmName} · {t.meta.location}
            </p>
            <h1 className="font-serif text-4xl font-semibold text-slate-900 dark:text-white sm:text-5xl">
              {t.services.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.services.heroSubtitle}
            </p>
          </div>

          {/* Search & Domain Filter Bar */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.services.searchPlaceholder}
                className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 ps-10 pe-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#25358B] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#6B82FF]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.services.resetSearch}
                  className="absolute end-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Domain Segmented Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDomainId('all')}
                className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedDomainId === 'all'
                    ? 'bg-[#25358B] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#25358B]/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {t.services.allDomainsFilter}
              </button>
              {t.content.domains.map((dom) => {
                const active = selectedDomainId === dom.id;
                return (
                  <button
                    key={dom.id}
                    type="button"
                    onClick={() => setSelectedDomainId(dom.id)}
                    className={`h-9 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#25358B] text-white font-semibold'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-[#25358B]/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {dom.letter}. {dom.title.split(' ')[0]} {dom.title.split(' ')[1] || ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Four Essential Pillars of Practice */}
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
                onClick={() => {
                  setSelectedDomainId('all');
                  setSearchQuery('');
                  document.getElementById('practice-areas-list')?.scrollIntoView({ behavior: 'smooth' });
                }}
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

      {/* 9 Practice Areas List */}
      <section id="practice-areas-list" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {filteredDomains.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0E1530]">
            <p className="text-base text-slate-600 dark:text-slate-300">{t.services.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedDomainId('all');
              }}
              className="mt-4 inline-flex h-10 items-center rounded-lg bg-[#25358B] px-4 text-xs font-semibold text-white hover:bg-[#192463]"
            >
              {t.services.resetSearch}
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredDomains.map((domain) => (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0E1530]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Domain Overview */}
                  <div className="flex flex-col justify-between border-b border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-e dark:border-slate-800 dark:bg-[#0B1126]">
                    <div className="space-y-3">
                      <div className="text-xs font-bold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
                        {domain.letter}.
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">
                        {domain.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                        {domain.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('contact', domain.id)}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#25358B] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#192463] whitespace-nowrap"
                      >
                        <span>{t.services.consultThisDomain}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          FIRM_CONTACTS.primaryWaNumber,
                          `${t.whatsapp.defaultGreeting} (${domain.letter}. ${domain.title})`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#168C44]/30 bg-white px-4 text-xs font-semibold text-[#168C44] transition-colors hover:bg-[#168C44] hover:text-white whitespace-nowrap dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-400 dark:hover:bg-[#168C44] dark:hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t.services.whatsappThisDomain}</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Interventions Checklist */}
                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      {t.services.interventionsTitle}
                    </h3>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {domain.interventions.map((item) => {
                        const match =
                          searchQuery.trim() &&
                          item.toLowerCase().includes(searchQuery.trim().toLowerCase());
                        return (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                              match
                                ? 'font-semibold text-[#25358B] dark:text-[#8CA2FF]'
                                : 'text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#25358B] dark:text-[#8CA2FF]" />
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* 5. CONSEIL ET ACCOMPAGNEMENT DES ENTREPRISES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#25358B] p-8 text-white sm:p-12 dark:bg-[#141F54]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-200">
                <Briefcase className="h-4 w-4" />
                <span>{t.meta.shortBrand}</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                {t.services.corporateTitle}
              </h2>
              <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
                {t.services.corporateIntro}
              </p>
              <p className="border-t border-white/15 pt-4 text-sm leading-relaxed text-blue-100">
                {t.services.corporateOutro}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'ohada')}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#25358B] transition-colors hover:bg-blue-50"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.content.corporateServices.map((service, idx) => (
                  <div
                    key={service}
                    className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/8 p-4"
                  >
                    <span className="text-xs font-bold text-blue-200 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-snug text-white">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
