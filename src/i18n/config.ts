export const languages = {
  es: 'Castellano',
  ca: 'Català',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

/** Códigos BCP-47 para hreflang y og:locale. */
export const localeCodes: Record<Lang, string> = {
  es: 'es-ES',
  ca: 'ca-ES',
  en: 'en',
};

/** Extrae el idioma de una URL tipo /ca/servicios/asfalto */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg in languages) return seg as Lang;
  return defaultLang;
}

/**
 * Construye una ruta con prefijo de idioma.
 * El idioma por defecto (es) vive en la raíz, sin prefijo.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean === '/' ? '/' : clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}
