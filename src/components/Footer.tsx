import React from 'react';
import { MapPin, MessageCircle, Phone, Scale } from 'lucide-react';
import { PageId, TranslationBundle } from '../types';
import { FIRM_CONTACTS, buildWhatsAppUrl } from '../constants/contacts';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  t: TranslationBundle;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, t }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 transition-colors dark:border-slate-800 dark:bg-[#060A18] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-2.5 shadow-xs dark:border-slate-700">
              <img
                src={FIRM_CONTACTS.logoPath}
                alt={t.meta.firmName}
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-md">
              {t.footer.brandSummary}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Scale className="h-4 w-4 shrink-0 text-[#25358B] dark:text-[#7E94FF]" />
              <span>{t.footer.confidentialityNotice}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', href: '/', label: t.nav.home },
                  { id: 'presentation', href: '/presentation', label: t.nav.presentation },
                  { id: 'services', href: '/services', label: t.nav.services },
                  { id: 'contact', href: '/contact', label: t.nav.contact },
                ] as { id: PageId; href: string; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="transition-colors hover:text-[#25358B] dark:hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.contactsTitle}
            </h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#25358B] dark:text-[#7E94FF]" />
                <span>{t.meta.location}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#168C44] dark:text-emerald-400" />
                <a
                  href={buildWhatsAppUrl(FIRM_CONTACTS.primaryWaNumber, t.whatsapp.defaultGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#168C44] hover:underline dark:text-emerald-400"
                >
                  WhatsApp : {FIRM_CONTACTS.primaryPhoneIntl}
                </a>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#168C44] dark:text-emerald-400" />
                <a
                  href={buildWhatsAppUrl(FIRM_CONTACTS.secondaryWaNumber, t.whatsapp.defaultGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#168C44] hover:underline dark:text-emerald-400"
                >
                  WhatsApp : {FIRM_CONTACTS.secondaryPhoneIntl}
                </a>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#25358B] dark:text-[#7E94FF]" />
                <a
                  href={FIRM_CONTACTS.primaryTelHref}
                  className="font-medium text-slate-800 hover:text-[#25358B] dark:text-slate-200 dark:hover:text-white"
                >
                  {FIRM_CONTACTS.primaryPhoneIntl}
                </a>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#25358B] dark:text-[#7E94FF]" />
                <a
                  href={FIRM_CONTACTS.secondaryTelHref}
                  className="font-medium text-slate-800 hover:text-[#25358B] dark:text-slate-200 dark:hover:text-white"
                >
                  {FIRM_CONTACTS.secondaryPhoneIntl}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {year} {t.footer.rights}
          </p>
          <p>
            {t.meta.founderName} · {t.meta.barAssociation}
          </p>
        </div>
      </div>
    </footer>
  );
};
