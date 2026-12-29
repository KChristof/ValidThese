// Source unique des contenus de ValidThèse : modifier ici, la page suit.
// Les textes anglais sont dans site-en.js : penser à y reporter toute modification de texte.

export const contact = {
  email: 'contact@cebistats.com',
  phoneDisplay: '+225 01 52 71 48 98',
  phoneIntl: '2250152714898',
  city: 'Abidjan, Côte d’Ivoire',
  cebistats: 'https://cebistats.com',
  tarifs: 'https://cebistats.com/tarifs',
  confidentialite: 'https://cebistats.com/confidentialite',
};

// Prix de départ, écrits une seule fois pour les deux langues
export const prix = { these: '100 000 FCFA', memoire: '75 000 FCFA' };

export const whatsapp = (text = 'Bonjour ValidThèse, je voudrais de l’aide pour ma thèse.') =>
  `https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '#parcours', label: 'Où en êtes-vous ?' },
  { href: '#avant-apres', label: 'Avant / après' },
  { href: '#offres', label: 'Formules' },
  { href: '#questions', label: 'Questions' },
  { href: 'https://cebistats.com/outils', label: 'Outils gratuits', ext: true },
];

// « Où en êtes-vous ? » : chaque étape a son propre message WhatsApp pré-rempli.
// tools : outils et guides gratuits de cebistats.com à essayer à cette étape.
export const stages = [
  {
    id: 'sujet',
    label: 'J’ai mon sujet',
    title: 'Partir sur un protocole solide',
    text: 'Le meilleur moment pour nous consulter. Un échantillon trop petit ou une variable oubliée ne se rattrapent pas après la collecte.',
    do: [
      'Calcul de la taille d’échantillon adapté à votre type d’étude',
      'Relecture de la fiche d’enquête : variables utiles, codage, biais à éviter',
      'Plan d’analyse statistique, à joindre au protocole',
      'Fiche numérique sur smartphone (KoboToolbox, ODK) si vous le souhaitez',
    ],
    tools: [
      { t: 'Taille d’échantillon', href: 'https://cebistats.com/outils#taille-echantillon' },
      { t: 'Nombre de sujets nécessaires', href: 'https://cebistats.com/outils/nombre-de-sujets' },
    ],
    get: 'Une note méthodologique et une fiche d’enquête prête pour le terrain.',
    msg: 'Bonjour ValidThèse, j’ai mon sujet de thèse et je voudrais de l’aide pour le protocole (échantillon, fiche d’enquête).',
  },
  {
    id: 'fiches',
    label: 'J’ai mes fiches papier',
    title: 'Transformer les fiches en base exploitable',
    text: 'Vos fiches sont remplies mais rien n’est encore saisi. Nous préparons un masque de saisie qui bloque les erreurs, ou nous saisissons pour vous.',
    do: [
      'Masque de saisie avec contrôles (plages de valeurs, champs obligatoires)',
      'Saisie de vos fiches si vous manquez de temps',
      'Double vérification sur un échantillon de fiches',
      'Dictionnaire des variables',
    ],
    tools: [
      { t: 'Check-list de nettoyage', href: 'https://cebistats.com/blog/nettoyer-base-de-donnees' },
    ],
    get: 'Une base propre au format Excel, SPSS ou Stata, prête pour l’analyse.',
    msg: 'Bonjour ValidThèse, mes fiches de thèse sont remplies et je voudrais de l’aide pour la saisie.',
  },
  {
    id: 'base',
    label: 'J’ai une base Excel',
    title: 'Nettoyer, analyser, interpréter',
    text: 'Le cas le plus fréquent. Nous vérifions votre base, nous menons les analyses prévues et nous vous expliquons chaque résultat.',
    do: [
      'Nettoyage : doublons, valeurs impossibles, codages incohérents',
      'Tableaux descriptifs et graphiques aux normes',
      'Tests (Chi-2, Student, ANOVA…), régression logistique, survie',
      'Séance d’explication des résultats, en visio ou en présentiel',
    ],
    tools: [
      { t: 'Quel test choisir ?', href: 'https://cebistats.com/outils#choix-du-test' },
      { t: 'Chi-2', href: 'https://cebistats.com/outils/chi2' },
      { t: 'Test t de Student', href: 'https://cebistats.com/outils/test-t-student' },
      { t: 'Courbe de survie', href: 'https://cebistats.com/outils/kaplan-meier' },
    ],
    get: 'Les tableaux et figures de votre partie Résultats, avec une note qui les explique.',
    msg: 'Bonjour ValidThèse, j’ai ma base de données de thèse sur Excel et je voudrais faire les analyses statistiques.',
  },
  {
    id: 'soutenance',
    label: 'Ma soutenance approche',
    title: 'Arriver serein devant le jury',
    text: 'Vos analyses sont faites, ou presque. Nous vérifions qu’elles tiennent et nous vous préparons aux questions de statistique.',
    do: [
      'Vérification des tests utilisés et des tableaux du manuscrit',
      'Corrections statistiques demandées par le directeur de thèse',
      'Diaporama de soutenance : tableaux et graphiques lisibles à l’écran',
      'Entraînement aux questions du jury sur la méthode et les résultats',
    ],
    tools: [
      { t: 'Refaire vos tests en ligne', href: 'https://cebistats.com/outils' },
      { t: 'Odds ratio et risque relatif', href: 'https://cebistats.com/outils/odds-ratio-risque-relatif' },
    ],
    get: 'Un manuscrit cohérent, un diaporama clair et des réponses prêtes.',
    msg: 'Bonjour ValidThèse, ma soutenance approche et je voudrais faire vérifier mes analyses et préparer ma présentation.',
  },
];

// Base brute de la comparaison avant / après (données fictives) : N°, âge, sexe, Hb, fer.
// Les cases signalées en rouge sont listées dans src/components/BeforeAfter.astro.
export const baseBrute = [
  ['001', '19', 'F', '9,8', 'non'],
  ['002', '24ans', 'f', '11.2', 'Oui'],
  ['003', '31', 'Féminin', '104', 'oui'],
  ['003', '31', 'Féminin', '104', 'oui'],
  ['004', '', 'F', '8,7', 'NON'],
  ['005', '270', 'F', '10,9', '?'],
  ['006', '28', 'F', '12,1', 'oui '],
  ['007', '35', 'F', '9.4', 'Non'],
];

// Corrections faites sur cette base
export const journal = [
  { l: '003', t: 'doublon retiré' },
  { l: '002, âge', t: '« 24ans » → 24' },
  { l: '005, âge', t: '270 → 27, corrigé après retour à la fiche' },
  { l: '003, Hb', t: '104 g/L → 10,4 g/dL, unité vérifiée sur la fiche' },
  { l: '004, âge, et 005, fer', t: 'laissés manquants, information introuvable' },
  { l: 'Décimales harmonisées', t: '11.2 → 11,2 ; 9.4 → 9,4' },
  { l: 'Codages harmonisés', t: 'f, Féminin → F ; Oui → oui ; NON, Non → non' },
];

export const offers = [
  {
    name: 'Analyse',
    price: `À partir de ${prix.these}`,
    priceNote: `ou à partir de ${prix.memoire} pour un mémoire`,
    for: 'Vous avez une base et vous voulez des résultats fiables.',
    items: [
      'Nettoyage de la base de données',
      'Statistiques descriptives',
      'Tests statistiques adaptés à vos objectifs',
      'Tableaux et graphiques aux normes',
      'Note d’interprétation des résultats',
    ],
  },
  {
    name: 'Soutenance',
    price: 'Sur devis',
    featured: true,
    for: 'L’accompagnement complet, de la base au jour J.',
    items: [
      'Tout le contenu de la formule Analyse',
      'Analyses avancées si nécessaire (régression, survie)',
      'Aide à la description de vos résultats',
      'Relecture méthodologique de votre discussion',
      'Diaporama de soutenance',
      'Préparation aux questions du jury',
      'Corrections statistiques demandées jusqu’à la soutenance',
    ],
  },
  {
    name: 'Délai court',
    price: 'Majoration',
    for: 'Votre date de dépôt est proche.',
    items: [
      'Traitement prioritaire de votre dossier',
      'Délai fixé ensemble avant de commencer, selon le volume de données',
      'Analyses ciblées sur ce que le manuscrit exige',
      'Échanges rapprochés sur WhatsApp',
    ],
  },
];

export const faq = [
  {
    q: 'Je ne suis pas à l’aise avec les statistiques. Est-ce un problème ?',
    a: 'Non. Nous prenons en charge la partie technique (logiciels, calculs, choix des tests) et nous vous expliquons chaque résultat en langage clair, pour que vous puissiez le présenter et le défendre vous-même.',
  },
  {
    q: 'Combien de temps faut-il ?',
    a: 'Pour une base déjà saisie, comptez en général 3 à 5 jours ouvrés. Si la saisie ou le masque de saisie sont à faire, le délai dépend du nombre de fiches. Le délai est toujours fixé avec vous avant de commencer.',
  },
  {
    q: 'Et si mon directeur ou le jury demande des corrections ?',
    a: 'Les corrections statistiques demandées sur le travail que nous avons réalisé (un tableau à ajouter, un test à refaire) sont incluses jusqu’à la soutenance.',
  },
  {
    q: 'Rédigez-vous la thèse à ma place ?',
    a: 'Non. Vous restez l’auteur de votre thèse. Nous réalisons les analyses, nous vous aidons à décrire les résultats et nous relisons votre discussion sous l’angle méthodologique, mais l’interprétation et l’argumentation restent les vôtres. C’est aussi ce qui vous permet de répondre au jury.',
  },
  {
    q: 'Quels logiciels utilisez-vous ?',
    a: 'R, SPSS, Stata et Epi Info pour l’analyse, KoboToolbox et ODK pour la collecte sur smartphone. Si votre faculté exige un logiciel précis, nous l’utilisons et nous pouvons vous remettre les fichiers de sortie.',
  },
  {
    q: 'Mes données restent-elles confidentielles ?',
    a: 'Oui. Vos données ne sont jamais partagées ni réutilisées. Après la soutenance, nous les supprimons ou les archivons selon votre choix.',
  },
  {
    q: 'Combien cela coûte-t-il ?',
    a: `Nos prix de départ sont affichés : à partir de ${prix.memoire} pour un mémoire et de ${prix.these} pour une thèse. Le montant définitif dépend du volume de données et des analyses demandées. Le premier échange est gratuit et vous recevez un devis avant tout engagement.`,
    link: { href: 'https://cebistats.com/tarifs', label: 'Voir les tarifs' },
  },
];

export const degrees = [
  'Thèse de médecine',
  'Thèse de pharmacie',
  'Thèse d’odontostomatologie',
  'DES / mémoire de spécialité',
  'Doctorat (PhD)',
  'Master ou licence',
];

// Guides publiés sur le blog de CEBI Stats
export const guides = [
  { href: 'https://cebistats.com/blog/taille-echantillon-these', t: 'Calculer la taille d’échantillon de sa thèse' },
  { href: 'https://cebistats.com/blog/rediger-resultats-these', t: 'Rédiger la partie Résultats d’une thèse' },
  { href: 'https://cebistats.com/blog/odds-ratio-risque-relatif-hazard-ratio', t: 'Odds ratio, risque relatif, hazard ratio : lequel choisir ?' },
  { href: 'https://cebistats.com/outils', t: '21 outils statistiques gratuits en ligne' },
];

// Textes de la page, de l'en-tête et du pied de page
export const textes = {
  deuxPoints: ' :',
  titre: 'ValidThèse | Analyse statistique des thèses en sciences de la santé, Abidjan',
  description: 'Accompagnement statistique des thèses de médecine, pharmacie et odontostomatologie : protocole, taille d’échantillon, saisie, analyse SPSS, R ou Stata, préparation de la soutenance. Un service de CEBI Stats à Abidjan.',
  organisation: {
    nom: 'ValidThèse par CEBI Stats',
    description: 'Accompagnement statistique des thèses en sciences de la santé : protocole, saisie, analyse, préparation de la soutenance.',
  },
  commun: {
    aller: 'Aller au contenu',
    waFlottant: 'Écrire à ValidThèse sur WhatsApp',
  },
  entete: {
    accueil: 'ValidThèse, accueil',
    par: 'par CEBI Stats',
    navigation: 'Navigation principale',
    bouton: 'Présenter ma thèse',
    ouvrir: 'Ouvrir le menu',
    fermer: 'Fermer le menu',
    langue: 'Langue : français. Changer de langue',
  },
  hero: {
    lieu: 'Médecine · Pharmacie · Odontostomatologie',
    h1: 'Des résultats de thèse que vous saurez défendre.',
    texte: 'Du protocole à la soutenance, nous prenons en charge la partie statistique de votre thèse et nous vous expliquons chaque résultat. Vous restez l’auteur, vous arrivez devant le jury en sachant ce que disent vos chiffres.',
    whatsapp: 'Écrire sur WhatsApp',
    etapes: 'Où en êtes-vous ?',
    gratuit: 'Premier échange gratuit',
    prix: 'Prix affichés',
    confidentiel: 'Données confidentielles',
  },
  // Tableau commenté de l'accueil : les chiffres sont dans src/components/HeroTable.astro
  tableau: {
    numero: 'Tableau III',
    titre: 'Facteurs associés à l’anémie pendant la grossesse (n = 312)',
    colonnes: ['Variable', 'n (%)', 'ORa [IC 95 %]', 'p'],
    lignes: ['Âge < 20 ans', 'Parité ≥ 3', 'Sans supplémentation en fer', 'Moins de 4 CPN'],
    source: 'ORa : odds ratio ajusté (régression logistique multivariée). Données fictives.',
    jury: 'Ce que vous direz au jury',
    notes: [
      { k: 'Lire un odds ratio ajusté', t: 'À âge, parité et nombre de CPN égaux, les femmes sans supplémentation en fer ont environ 2,4 fois plus de chances d’être anémiées.' },
      { k: 'Lire un intervalle de confiance', t: 'L’intervalle [0,8 – 2,3] contient 1 : l’association n’est pas significative. On ne peut pas conclure à un effet de la parité.' },
      { k: 'Lire une valeur p', t: 'p = 0,024 < 0,05 : l’association est significative. La valeur p ne dit rien de sa force ; c’est l’odds ratio qui la mesure.' },
    ],
  },
  parcours: {
    h2: 'Où en êtes-vous dans votre thèse\u00a0?',
    texte: 'Nous intervenons à n’importe quelle étape. Choisissez la vôtre pour voir ce que nous faisons.',
    onglets: 'Étape de votre thèse',
    recevez: 'Vous recevez :',
    devis: 'Demander un devis pour cette étape',
    essayer: 'À essayer gratuitement :',
  },
  avantApres: {
    kicker: 'Avant / après',
    h2: 'De la base Excel au tableau du manuscrit',
    lead: 'Âges saisis « 24ans » ou « 270 », doublons, « oui », « Oui » et « OUI » comptés comme trois réponses : une base de thèse arrive rarement propre.',
    texte: 'Chaque correction est notée dans un journal que vous recevez avec la base. Les tableaux suivent la présentation attendue dans les facultés de santé : titre numéroté, effectifs, pourcentages, une décimale.',
    aide: 'Faites glisser le curseur pour comparer.',
    journal: 'Journal des corrections de cet exemple',
    avant: 'Avant',
    avantLong: 'Avant : base Excel brute',
    apres: 'Après',
    apresLong: 'Après : tableau aux normes',
    curseur: 'Faire glisser pour comparer avant et après',
    fichier: 'base_these_FINAL_v2.xlsx',
    entetes: ['N°', 'Age', 'Sexe', 'Hb', 'Fer'],
    numero: 'Tableau I',
    titre: 'Caractéristiques des participantes (n = 312)',
    colonnes: ['Variable', 'Effectif', '%'],
    lignes: ['Classe d’âge', '< 20 ans', '20 – 34 ans', '≥ 35 ans', 'Anémie (Hb < 11 g/dL)', 'Supplémentation en fer'],
    source: 'Âge moyen : 26,4 ± 5,8 ans. Données fictives.',
  },
  formules: {
    h2: 'Trois formules',
    lead: 'Le tarif dépend du volume de données et des analyses prévues. Décrivez votre sujet, nous vous répondons avec un devis précis.',
    lien: 'Voir les prix de départ',
    drapeau: 'La plus complète',
    demander: 'Demander cette formule',
    message: (nom) => `Bonjour ValidThèse, je suis intéressé(e) par la formule « ${nom} » pour ma thèse.`,
  },
  regles: {
    kicker: 'Nos règles',
    h2: 'Votre thèse reste la vôtre',
    lead: 'Un jury repère vite un étudiant qui ne comprend pas ses propres résultats. Notre travail est de vous rendre autonome sur votre analyse, pas de la faire à votre place sans explication.',
    oui: 'Ce que nous faisons',
    ouiListe: [
      'Les analyses statistiques, avec la justification de chaque test',
      'Une explication de chaque résultat, jusqu’à ce qu’il soit clair pour vous',
      'L’aide à la description des résultats dans le manuscrit',
      'La relecture méthodologique de votre discussion',
    ],
    non: 'Ce que nous ne faisons pas',
    nonListe: [
      'Rédiger votre discussion ou votre conclusion',
      'Modifier des données pour obtenir un résultat significatif',
      'Promettre une mention : elle dépend de votre travail et du jury',
    ],
  },
  questions: {
    h2: 'Questions d’étudiants',
    avant: 'Une autre question\u00a0? Posez-la sur',
    ou: 'ou à',
  },
  contact: {
    h2: 'Votre thèse en quelques lignes',
    lead: 'Votre sujet, l’état de vos données, votre date de soutenance. Nous répondons avec un devis.',
    email: 'E-mail',
    ville: 'Ville',
    nom: 'Nom et prénom',
    diplome: 'Diplôme',
    soutenance: 'Soutenance prévue',
    dates: ['Pas encore fixée', 'Dans plus de 3 mois', 'Dans 1 à 3 mois', 'Dans moins d’un mois'],
    besoin: 'Votre sujet et votre besoin',
    exemple: 'Ex. : thèse sur l’anémie chez la femme enceinte, 300 fiches saisies sur Excel, besoin des analyses et des tableaux.',
    erreur: 'Indiquez votre nom et votre besoin.',
    envoyerWa: 'Envoyer sur WhatsApp',
    envoyerMail: 'Envoyer par e-mail',
    note: 'Le formulaire ouvre WhatsApp ou votre messagerie avec votre message pré-rempli. Rien n’est enregistré sur ce site.',
    // Message préparé par le formulaire
    message: { bonjour: 'Bonjour ValidThèse,', nom: 'Nom :', diplome: 'Diplôme :', soutenance: 'Soutenance :', objet: 'Thèse :' },
  },
  pied: {
    marque: [' est le service de ', ' dédié aux thèses et mémoires en sciences de la santé.'],
    contact: 'Contact',
    guides: 'Guides gratuits',
    fictif: 'Exemples de tableaux sur cette page : données fictives',
    confidentialite: 'Confidentialité',
  },
};
