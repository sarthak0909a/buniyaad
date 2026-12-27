import { en, type TranslationDict } from './en';
import { hi } from './hi';
import type { Locale } from '@/lib/url';

const dicts: Record<Locale, TranslationDict> = {
  en,
  hi: hi as TranslationDict,
};

export function getTranslations(locale: Locale): TranslationDict {
  return dicts[locale] ?? en;
}

export type { Locale, TranslationDict };
