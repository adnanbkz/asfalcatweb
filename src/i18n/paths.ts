import { languages, defaultLang, type Lang } from './config';

/**
 * getStaticPaths para las rutas [...lang].
 * El idioma por defecto genera la ruta sin prefijo (lang = undefined).
 */
export function langPaths() {
  return (Object.keys(languages) as Lang[]).map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}
