# ValidThèse

Site de [validthese.cebistats.com](https://validthese.cebistats.com), le service de CEBI Stats dédié aux thèses et mémoires en sciences de la santé.

Site statique [Astro](https://astro.build), une page en français (`/`) et en anglais (`/en`), déployé sur Vercel (un push sur `main` part en production).

## Développer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```

## Où modifier quoi

| Contenu | Fichier |
| --- | --- |
| Coordonnées, étapes « Où en êtes-vous ? », liens vers les outils, journal des corrections, formules et prix, FAQ, guides | `src/data/site.js` |
| Textes de la page, de l'en-tête et du pied de page | `textes` dans `src/data/site.js` |
| Textes anglais | `src/data/site-en.js` |
| Mise en page de l'accueil, commune aux deux langues | `src/vues/Accueil.astro` |
| Tableau commenté de l'accueil (chiffres) | `src/components/HeroTable.astro` |
| Comparaison avant / après | `src/components/BeforeAfter.astro` |
| Couleurs et typographie | `src/styles/global.css` |
| Apparition des blocs au défilement | `src/lib/anime.js` |

Le logo (`public/logo-cb.svg`) est le même que celui de cebistats.com. Après l'avoir modifié, régénérer les PNG avec `node scripts/make-images.mjs` (nécessite `sharp`).

## Deux langues

- La mise en page n'est écrite qu'une fois ; `src/data/donnees.js` donne les textes selon l'adresse de la page.
- Après une modification de texte dans `site.js`, reporter la traduction dans `site-en.js`. Les prix (`prix`), adresses et coordonnées ne s'écrivent que dans `site.js`.
- Adresses, balises hreflang et nombres à l'anglaise : `src/lib/langue.js`.
- Les outils et les guides n'existent qu'en français : la page anglaise le signale par « (in French) ».

## Liens avec cebistats.com

Les outils et les guides restent sur cebistats.com : ce site y renvoie, sans les recopier. Le nombre d'outils (« 21 outils ») est écrit dans `src/data/site.js` et doit suivre celui de cebistats.com.

L'adresse `validthese-site.vercel.app` redirige vers `validthese.cebistats.com` (`vercel.json`).

## Règles de contenu

- Aucun nom de personne sur le site : CEBI Stats signe en tant que cabinet.
- Pas d'adresse postale, ni de mesure d'audience.
- Le journal des corrections doit correspondre à la base brute de la comparaison avant / après.
- Pas de témoignage, de chiffre ou d'exemple de thèse sans source vérifiable.
- Pas d'appel à une API d'IA depuis le navigateur : une clé placée dans le code client est lisible par tous.
- Les tableaux d'exemple utilisent des données fictives et le disent.
