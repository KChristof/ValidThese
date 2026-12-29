// Français et anglais : adresses des pages traduites. La page française reste la version par défaut.

// Adresse française → adresse anglaise
export const paires = { '/': '/en' };
const versFr = Object.fromEntries(Object.entries(paires).map(([fr, en]) => [en, fr]));

const propre = (chemin) => chemin.replace(/\/$/, '') || '/';

/** Langue d'une page d'après son adresse. */
export const langueDe = (chemin) => (/^\/en(\/|$)/.test(chemin) ? 'en' : 'fr');

/** Adresses de la page dans chaque langue, ou null si elle n'est pas traduite (page 404). */
export function versions(chemin) {
  const p = propre(chemin);
  if (paires[p]) return { fr: p, en: paires[p] };
  if (versFr[p]) return { fr: versFr[p], en: p };
  return null;
}

/** Nombres des tableaux, écrits à la française (12,2 ; 1,1 – 3,4), rendus dans la langue de la page. */
export const nombrePour = (lang) => (texte) =>
  lang === 'en' ? texte.replace(/(\d),(\d)/g, '$1.$2').replace(/(\d) – (\d)/g, '$1–$2') : texte;
