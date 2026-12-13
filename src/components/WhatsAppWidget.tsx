import React, { useState } from 'react';
import { MessageCircle, Phone, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TranslationBundle } from '../types';
import { FIRM_CONTACTS, buildWhatsAppUrl } from '../constants/contacts';

interface WhatsAppWidgetProps {
  t: TranslationBundle;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [promptDismissed, setPromptDismissed] = useState(false);
  const [quickMessage, setQuickMessage] = useState('');

  const effectiveMessage = quickMessage.trim() || t.whatsapp.defaultGreeting;

  return (
    <div className="fixed bottom-4 end-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:end-6">
      {/* Expanded Real-Time Communication Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0F1733]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 bg-[#25358B] px-5 py-4 text-white">
              <div>
                <h3 className="font-sans text-sm font-semibold text-white">{t.whatsapp.panelTitle}</h3>
                <p className="mt-0.5 text-xs text-blue-100">{t.whatsapp.panelSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.nav.closeMenu}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Direct Lines */}
            <div className="space-y-3 p-4">
              {/* Line 1: ONLY WhatsApp + Call */}
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 tabular-nums dark:text-slate-100">
                  <span>{t.whatsapp.line1Label}</span>
                  <span className="text-[11px] font-semibold text-[#168C44] dark:text-emerald-400">
                    WhatsApp
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <a
                    href={FIRM_CONTACTS.primaryTelHref}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#25358B]/25 bg-white px-3 py-2 text-xs font-semibold text-[#25358B] transition-colors hover:bg-[#25358B] hover:text-white dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-[#25358B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{t.whatsapp.callAction}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(FIRM_CONTACTS.primaryWaNumber, effectiveMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#168C44] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#127337]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.whatsapp.messageAction}</span>
                  </a>
                </div>
              </div>

              {/* Line 2: Call + WhatsApp */}
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 tabular-nums dark:text-slate-100">
                  <span>{t.whatsapp.line2Label}</span>
                  <span className="text-[11px] font-semibold text-[#168C44] dark:text-emerald-400">
                    WhatsApp
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <a
                    href={FIRM_CONTACTS.secondaryTelHref}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#25358B]/25 bg-white px-3 py-2 text-xs font-semibold text-[#25358B] transition-colors hover:bg-[#25358B] hover:text-white dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:hover:bg-[#25358B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{t.whatsapp.callAction}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(FIRM_CONTACTS.secondaryWaNumber, effectiveMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#168C44] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#127337]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.whatsapp.messageAction}</span>
                  </a>
                </div>
              </div>

              {/* Quick Message Composer -> Sends to primary priority WhatsApp */}
              <div className="pt-1">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={quickMessage}
                    onChange={(e) => setQuickMessage(e.target.value)}
                    placeholder={t.whatsapp.quickMsgPlaceholder}
                    className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#25358B] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <a
                    href={buildWhatsAppUrl(FIRM_CONTACTS.primaryWaNumber, effectiveMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.whatsapp.sendQuickMsg}
                    title={t.whatsapp.sendQuickMsg}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#168C44] text-white transition-colors hover:bg-[#127337]"
                  >
                    <Send className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Trigger Row */}
      <div className="flex items-center gap-2.5">
        {!isOpen && !promptDismissed && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 shadow-lg dark:border-slate-700 dark:bg-[#0F1733] dark:text-slate-100"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-start hover:text-[#25358B] dark:hover:text-blue-300"
            >
              {t.whatsapp.promptBubble}
            </button>
            <button
              type="button"
              onClick={() => setPromptDismissed(true)}
              aria-label={t.nav.closeMenu}
              className="rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}

        <div className="relative">
          {!isOpen && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.14, 1], opacity: [0.55, 0, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-1 rounded-full bg-[#168C44]/40"
            />
          )}
          <motion.button
            type="button"
            animate={isOpen ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={t.whatsapp.panelTitle}
            className="relative flex h-12 items-center gap-2 rounded-full bg-[#168C44] px-3.5 text-white shadow-xl ring-4 ring-white/80 transition-colors hover:bg-[#127337] dark:ring-[#080D1F]/80 sm:h-13 sm:px-4"
          >
            {isOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <>
                <motion.span
                  animate={{ rotate: [0, -10, 10, -6, 6, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
                  className="inline-flex shrink-0"
                >
                  <MessageCircle className="h-5 w-5" />
                </motion.span>
                <span className="text-xs font-semibold tabular-nums whitespace-nowrap sm:text-sm">
                  WhatsApp · {FIRM_CONTACTS.primaryPhoneDisplay}
                </span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};
