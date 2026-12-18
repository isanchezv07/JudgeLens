import es from './locales/es.json';
import en from './locales/en.json';

export const translations = { es, en } as const;
export type Lang = keyof typeof translations;
export type Translation = typeof es;

export const LANGS: Lang[] = ['es', 'en'];
export const DEFAULT_LANG: Lang = 'es';

export function detectLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const saved = localStorage.getItem('lang');
  if (saved === 'es' || saved === 'en') return saved;
  const nav = (navigator.language || '').toLowerCase();
  return nav.startsWith('es') ? 'es' : 'en';
}

export function getT(lang: Lang): Translation {
  return (translations[lang] || translations.es) as Translation;
}
