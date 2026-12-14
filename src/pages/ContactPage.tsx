import React, { useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
} from 'lucide-react';
import { motion } from 'motion/react';
import { TranslationBundle } from '../types';
import { FIRM_CONTACTS, buildWhatsAppUrl } from '../constants/contacts';

interface ContactPageProps {
  t: TranslationBundle;
  initialDomainId?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ t, initialDomainId }) => {
  const defaultDomain =
    t.content.domains.find((d) => d.id === initialDomainId)?.title ||
    t.content.domains[0]?.title ||
    '';

  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [clientType, setClientType] = useState(t.contact.clientTypesOptions[0]);
  const [domain, setDomain] = useState(defaultDomain);
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<'primary' | 'secondary' | null>(null);
  const whatsappLinkRef = useRef<HTMLAnchorElement>(null);

  const handleCopy = async (text: string, key: 'primary' | 'secondary') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const formattedWhatsAppPayload = [
    'Venant du site web',
    `${t.meta.firmName} — ${t.contact.formTitle}`,
    `${t.contact.fieldName}: ${name || '-'}`,
    `${t.contact.fieldEmailOrPhone}: ${contactInfo || '-'}`,
    `${t.contact.fieldClientType}: ${clientType}`,
    `${t.contact.fieldDomain}: ${domain}`,
    `${t.contact.fieldMessage}: ${message || t.whatsapp.defaultGreeting}`,
  ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    whatsappLinkRef.current?.click();
  };

  return (
    <div className="space-y-16 pb-20 sm:space-y-20 sm:pb-28">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white pt-12 pb-10 dark:border-slate-800 dark:bg-[#0B1126] sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
              {t.meta.location}
            </p>
            <h1 className="font-serif text-4xl font-semibold text-slate-900 dark:text-white sm:text-5xl">
              {t.contact.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.contact.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Lines & Office Details */}
          <div className="space-y-6 lg:col-span-5">
            {/* Direct Phone / WhatsApp Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0E1530]">
              <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-white">
                {t.contact.directLinesTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {t.contact.directLinesSubtitle}
              </p>

              <div className="mt-6 space-y-4">
                {/* Line 1 */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700/80 dark:bg-slate-900/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-2xl font-semibold text-[#25358B] tabular-nums dark:text-white">
                      {FIRM_CONTACTS.primaryPhoneDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(FIRM_CONTACTS.primaryPhoneIntl, 'primary')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#25358B] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {copiedKey === 'primary' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{t.contact.copiedFeedback}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.contact.copyNumber}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={FIRM_CONTACTS.primaryTelHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#25358B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#192463] whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{t.contact.callNow}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(FIRM_CONTACTS.primaryWaNumber, t.whatsapp.defaultGreeting)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#168C44] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#127337] whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t.contact.chatWhatsApp}</span>
                    </a>
                  </div>
                </div>

                {/* Line 2 */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700/80 dark:bg-slate-900/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-2xl font-semibold text-[#25358B] tabular-nums dark:text-white">
                      {FIRM_CONTACTS.secondaryPhoneDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(FIRM_CONTACTS.secondaryPhoneIntl, 'secondary')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#25358B] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {copiedKey === 'secondary' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{t.contact.copiedFeedback}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.contact.copyNumber}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={FIRM_CONTACTS.secondaryTelHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#25358B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#192463] whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{t.contact.callNow}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(FIRM_CONTACTS.secondaryWaNumber, t.whatsapp.defaultGreeting)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#168C44] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#127337] whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t.contact.chatWhatsApp}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Location & Hours */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0E1530]">
              <div className="flex items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src="/assets/processed/clean_4_contact_full.jpg"
                  alt={`${t.meta.founderName} — ${t.meta.firmName} (${t.meta.location})`}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="space-y-4 p-6">
                <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  {t.contact.officeTitle}
                </h3>
                <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#25358B] dark:text-[#8CA2FF]" />
                    <span>{t.contact.officeAddress}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#25358B] dark:text-[#8CA2FF]" />
                    <div>
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        {t.contact.officeHoursLabel}
                      </div>
                      <div>{t.contact.officeHoursValue}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#25358B] dark:text-[#8CA2FF]" />
                    <span>{t.contact.officeBarLabel}</span>
                  </div>
                </div>

                {/* Compact Google Maps Link Row */}
                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <a
                    href={FIRM_CONTACTS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between gap-3 rounded-xl border border-[#25358B]/20 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#25358B] transition-colors hover:border-[#25358B] hover:bg-[#25358B] hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-[#8CA2FF] dark:hover:border-[#6B82FF] dark:hover:bg-[#25358B] dark:hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.contact.openGoogleMaps}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Request Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-[#0E1530]"
            >
              <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white">
                {t.contact.formTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {t.contact.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t.contact.fieldName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.fieldNamePlaceholder}
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#25358B] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#6B82FF]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-info"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t.contact.fieldEmailOrPhone}
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder={t.contact.fieldEmailOrPhonePlaceholder}
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#25358B] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#6B82FF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="client-type"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t.contact.fieldClientType}
                      </label>
                      <select
                        id="client-type"
                        value={clientType}
                        onChange={(e) => setClientType(e.target.value)}
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-[#25358B] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#6B82FF]"
                      >
                        {t.contact.clientTypesOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="legal-domain"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t.contact.fieldDomain}
                      </label>
                      <select
                        id="legal-domain"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-[#25358B] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#6B82FF]"
                      >
                        {t.content.domains.map((dom) => (
                          <option key={dom.id} value={dom.title}>
                            {dom.letter}. {dom.title}
                          </option>
                        ))}
                        <option value={t.services.corporateTitle}>
                          {t.services.corporateTitle}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                    >
                      {t.contact.fieldMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.fieldMessagePlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#25358B] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#6B82FF]"
                    />
                  </div>

                  <div className="pt-2">
                    <div className="relative inline-block">
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.04, 1], opacity: [0.45, 0, 0.45] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="pointer-events-none absolute -inset-1 rounded-xl bg-[#168C44]/35"
                      />
                      <motion.a
                        ref={whatsappLinkRef}
                        href={buildWhatsAppUrl(FIRM_CONTACTS.primaryWaNumber, formattedWhatsAppPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="relative inline-flex h-12 items-center gap-2.5 rounded-xl bg-[#168C44] px-6 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#127337]"
                      >
                        <motion.span
                          animate={{ rotate: [0, -12, 12, -8, 8, 0] }}
                          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
                          className="inline-flex shrink-0"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </motion.span>
                        <span>{t.contact.sendViaWhatsApp}</span>
                      </motion.a>
                    </div>
                  </div>
                </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
