import React, { useRef, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Eye,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Scale,
  ShieldAlert,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem, PageId, TranslationBundle } from '../types';
import { FIRM_CONTACTS } from '../constants/contacts';

interface PresentationPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const PresentationPage: React.FC<PresentationPageProps> = ({ t, onNavigate }) => {
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const bgAmbientRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const togglePlayPause = () => {
    const vid = mainVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  const toggleSound = () => {
    const vid = mainVideoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
      if (vid.paused) {
        vid.play().catch(() => {});
        setIsPaused(false);
      }
    }
  };

  const seekToChapter = (seconds: number) => {
    const vid = mainVideoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    vid.play().catch(() => {});
    setIsPaused(false);
  };

  return (
    <div className="space-y-20 pb-20 sm:space-y-24 sm:pb-28">
      {/* 1. CABINET SHOWCASE HERO WITH VIDEO 16 BOTH IN BACKGROUND & UN-CROPPED FOREGROUND PLAYER */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#0B1126] text-white dark:border-slate-800">
        {/* Atmospheric Background Video 16 ("vidéo EN AR") */}
        <video
          ref={bgAmbientRef}
          src={FIRM_CONTACTS.videoPresentationPath}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-md"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#080D1F]/92 via-[#131C4D]/82 to-[#080D1F]/95" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Clear Institutional Identity of the Cabinet */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center rounded-lg border border-white/15 bg-white p-2 shadow-md">
                <img
                  src={FIRM_CONTACTS.logoPath}
                  alt={t.meta.firmName}
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain"
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                  {t.presentation.heroOverline}
                </p>
                <h1 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                  {t.presentation.heroTitle}
                </h1>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {t.presentation.heroSubtitle}
              </p>

              {/* Key Institutional Anchors */}
              <div className="grid grid-cols-1 gap-3 border-y border-white/15 py-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                  <div className="text-sm">
                    <div className="font-semibold text-white">{t.meta.founderName}</div>
                    <div className="text-xs text-blue-200">{t.meta.founderTitle}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                  <div className="text-sm">
                    <div className="font-semibold text-white">{t.meta.location}</div>
                    <div className="text-xs text-blue-200">{t.meta.fourPillars}</div>
                  </div>
                </div>
              </div>

              {/* Interactive Video Chapter Jump Buttons */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  {t.hero.videoPreviewLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => seekToChapter(8)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <Building2 className="h-3.5 w-3.5 text-blue-200" />
                    <span>00:08 · Plaque & Entrée</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => seekToChapter(60)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <Play className="h-3.5 w-3.5 text-blue-200" />
                    <span>01:00 · Bureaux & Dossiers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => seekToChapter(88)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <Scale className="h-3.5 w-3.5 text-blue-200" />
                    <span>01:28 · Bureau de Maître NJIKE</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldAlert className="h-4 w-4 shrink-0 text-blue-300" />
                <span>{t.presentation.privacyNote}</span>
              </div>
            </motion.div>

            {/* Right Column: Clean Uncropped 9:16 Cabinet Tour Video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center lg:col-span-5"
            >
              <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/20 bg-black shadow-2xl">
                <video
                  ref={mainVideoRef}
                  src={FIRM_CONTACTS.videoPresentationPath}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  controls
                  className="aspect-[9/16] w-full object-cover bg-black"
                />
                <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#0E1530] px-3 py-2.5">
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
                  >
                    {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    <span>{isPaused ? t.presentation.videoResume : t.presentation.videoPause}</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleSound}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#25358B] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3348B8]"
                  >
                    {isMuted ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>{t.presentation.videoPlayWithSound}</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>{t.presentation.videoBackToAmbient}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL TEXT: 1. PRÉSENTATION & 2. NOTRE VISION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Section 1 */}
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              {t.presentation.section1Title}
            </h2>
            <div className="max-w-prose space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {t.presentation.section1Paragraphs.map((para, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:me-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#25358B] dark:first-letter:text-[#8CA2FF]'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Section 2: Vision & Founder Identity Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0E1530]">
              <h2 className="font-serif text-2xl font-semibold text-[#25358B] dark:text-[#8CA2FF] sm:text-3xl">
                {t.presentation.section2Title}
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                {t.presentation.section2Paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <img
                  src="/assets/processed/founder_bust.jpg"
                  alt={t.meta.founderName}
                  referrerPolicy="no-referrer"
                  className="h-24 w-20 shrink-0 rounded-xl border border-slate-200 bg-white object-cover object-top dark:border-slate-700"
                />
                <div>
                  <div className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                    {t.meta.founderName}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {t.meta.founderTitle}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.meta.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAÎTRE RODRIGUE NJIKE PHOTO GALLERY */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0B1126] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              {t.presentation.galleryTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.presentation.gallerySubtitle}
            </p>
          </div>

          <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {t.presentation.galleryItems.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group mb-6 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white text-start shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-[#0E1530]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="border-t border-slate-100 p-4 dark:border-slate-800/80">
                  <p className="text-xs font-medium text-[#25358B] dark:text-[#8CA2FF]">
                    {item.context}
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-slate-900 dark:text-white">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VIDEO 15: CONFERENCE PODIUM ADDRESS (ONLY STRANGERS' FACES BLURRED) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#0E1530]">
          <div className="space-y-5 lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#25358B] dark:text-[#8CA2FF]">
              {t.meta.barAssociation}
            </div>
            <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              {t.presentation.conferenceTitle}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.presentation.conferenceSubtitle}
            </p>
            <p className="border-y border-slate-200 py-4 text-sm italic text-slate-600 dark:border-slate-800 dark:text-slate-300">
              {t.presentation.conferenceCaption}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Eye className="h-4 w-4 shrink-0 text-[#25358B] dark:text-[#8CA2FF]" />
              <span>{t.presentation.privacyNote}</span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-lg dark:border-slate-700">
              <video
                src={FIRM_CONTACTS.videoConferencePath}
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full object-cover bg-black"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 5-STEP WORKING METHODOLOGY & COMMITMENTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Interactive 5-Step Methodology */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
                {t.presentation.methodTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {t.presentation.methodSubtitle}
              </p>
            </div>

            <div className="space-y-3">
              {t.content.methodSteps.map((step, idx) => {
                const isSelected = activeStep === idx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full rounded-xl border p-5 text-start transition-all duration-200 ${
                      isSelected
                        ? 'border-[#25358B] bg-[#25358B]/5 shadow-xs dark:border-[#6B82FF] dark:bg-[#25358B]/20'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0E1530] dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                            isSelected
                              ? 'bg-[#25358B] text-white'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2.5 ps-11 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 7: Commitments */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-[#25358B] p-6 text-white sm:p-8 dark:border-slate-800 dark:bg-[#141F54]">
              <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                {t.presentation.commitmentsTitle}
              </h2>
              <p className="mt-2 text-sm text-blue-100">{t.presentation.commitmentsSubtitle}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-blue-200">
                {t.content.commitmentsIntro}
              </p>

              <ul className="mt-4 space-y-3">
                {t.content.commitments.map((commitment) => (
                  <li key={commitment} className="flex items-start gap-3 text-sm leading-relaxed text-white/95">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-200" />
                    <span>{commitment}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/15 pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-[#25358B] transition-colors hover:bg-blue-50"
                >
                  {t.hero.primaryCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-white dark:bg-[#0E1530]"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t.nav.closeMenu}
                className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxItem.src}
                alt={lightboxItem.caption}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full bg-slate-950 object-contain"
              />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#25358B] dark:text-[#8CA2FF]">
                  {lightboxItem.context}
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
