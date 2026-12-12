import { LanguageCode, LanguageOption, TranslationBundle } from '../../types';
import { fr } from './fr';
import { en } from './en';
import { es } from './es';
import { de } from './de';
import { zh } from './zh';
import { ar } from './ar';

export const LANGUAGES: LanguageOption[] = [
  { code: 'fr', nativeLabel: 'Français', shortLabel: 'FR', dir: 'ltr' },
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'es', nativeLabel: 'Español', shortLabel: 'ES', dir: 'ltr' },
  { code: 'de', nativeLabel: 'Deutsch', shortLabel: 'DE', dir: 'ltr' },
  { code: 'zh', nativeLabel: '中文', shortLabel: 'ZH', dir: 'ltr' },
  { code: 'ar', nativeLabel: 'العربية', shortLabel: 'AR', dir: 'rtl' },
];

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  fr,
  en,
  es,
  de,
  zh,
  ar,
};
