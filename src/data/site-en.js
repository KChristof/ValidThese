// Version anglaise des contenus de site.js. Les prix, adresses et coordonnées viennent toujours de site.js :
// seuls les textes sont traduits ici. Une étape, une formule ou un lien ajouté dans site.js sans traduction
// s'affiche en français sur la page anglaise.
import * as fr from './site.js';

export const waDefaut = 'Hello ValidThèse, I would like some help with my thesis.';

// 100 000 FCFA → 100,000 FCFA
const montant = (texte) => texte.replace(/(\d) (?=\d{3})/g, '$1,');

export const contact = {
  ...fr.contact,
  cebistats: 'https://cebistats.com/en',
  tarifs: 'https://cebistats.com/en/pricing',
  confidentialite: 'https://cebistats.com/en/privacy',
};

const navEn = {
  '#parcours': 'Your stage',
  '#avant-apres': 'Before / after',
  '#offres': 'Packages',
  '#questions': 'Questions',
  'https://cebistats.com/outils': 'Free tools (in French)',
};
export const nav = fr.nav.map((n) => ({ ...n, label: navEn[n.href] ?? n.label }));

// Outils et guides de cebistats.com : ils n'existent qu'en français, la page le signale à côté de chaque liste
const liensEn = {
  'https://cebistats.com/outils#taille-echantillon': 'Sample size',
  'https://cebistats.com/outils/nombre-de-sujets': 'Number of subjects needed',
  'https://cebistats.com/blog/nettoyer-base-de-donnees': 'Data cleaning checklist',
  'https://cebistats.com/outils#choix-du-test': 'Which test should I use?',
  'https://cebistats.com/outils/chi2': 'Chi-square',
  'https://cebistats.com/outils/test-t-student': 'Student’s t-test',
  'https://cebistats.com/outils/kaplan-meier': 'Survival curve',
  'https://cebistats.com/outils': 'Rerun your tests online',
  'https://cebistats.com/outils/odds-ratio-risque-relatif': 'Odds ratio and relative risk',
};

const stagesEn = {
  sujet: {
    label: 'I have my topic',
    title: 'Start with a sound protocol',
    text: 'The best time to consult us. A sample that is too small or a forgotten variable cannot be fixed after data collection.',
    do: [
      'Sample size calculation suited to your type of study',
      'Review of the data collection form: useful variables, coding, biases to avoid',
      'Statistical analysis plan, to attach to the protocol',
      'Digital form on smartphone (KoboToolbox, ODK) if you wish',
    ],
    get: 'A methodological note and a data collection form ready for the field.',
    msg: 'Hello ValidThèse, I have my thesis topic and I would like help with the protocol (sample size, data collection form).',
  },
  fiches: {
    label: 'I have my paper forms',
    title: 'Turn the forms into a usable database',
    text: 'Your forms are filled in but nothing has been entered yet. We prepare a data entry form that blocks errors, or we enter the data for you.',
    do: [
      'Data entry form with checks (value ranges, required fields)',
      'Entry of your forms if you are short of time',
      'Double checking on a sample of forms',
      'Data dictionary',
    ],
    get: 'A clean database in Excel, SPSS or Stata format, ready for analysis.',
    msg: 'Hello ValidThèse, my thesis forms are filled in and I would like help with data entry.',
  },
  base: {
    label: 'I have an Excel database',
    title: 'Clean, analyse, interpret',
    text: 'The most common case. We check your database, run the planned analyses and explain each result to you.',
    do: [
      'Cleaning: duplicates, impossible values, inconsistent coding',
      'Descriptive tables and charts to academic standards',
      'Tests (chi-square, Student’s t, ANOVA…), logistic regression, survival analysis',
      'A session to explain the results, by video call or in person',
    ],
    get: 'The tables and figures for your Results section, with a note explaining them.',
    msg: 'Hello ValidThèse, I have my thesis database in Excel and I would like to have the statistical analyses done.',
  },
  soutenance: {
    label: 'My defence is coming up',
    title: 'Face the jury with confidence',
    text: 'Your analyses are done, or nearly. We check that they hold up and prepare you for the statistics questions.',
    do: [
      'Check of the tests used and of the tables in the manuscript',
      'Statistical corrections requested by your supervisor',
      'Defence slides: tables and charts that are readable on screen',
      'Practice with the jury’s questions on methods and results',
    ],
    get: 'A consistent manuscript, clear slides and answers at the ready.',
    msg: 'Hello ValidThèse, my defence is coming up and I would like to have my analyses checked and prepare my presentation.',
  },
};
export const stages = fr.stages.map((s) => ({
  ...s,
  ...stagesEn[s.id],
  tools: s.tools.map((o) => ({ ...o, t: liensEn[o.href] ?? o.t })),
}));

// Même base que dans site.js. En anglais, c'est la virgule décimale qui est l'erreur de saisie.
export const baseBrute = [
  ['001', '19', 'F', '9.8', 'no'],
  ['002', '24yrs', 'f', '11,2', 'Yes'],
  ['003', '31', 'Female', '104', 'yes'],
  ['003', '31', 'Female', '104', 'yes'],
  ['004', '', 'F', '8.7', 'NO'],
  ['005', '270', 'F', '10.9', '?'],
  ['006', '28', 'F', '12.1', 'yes '],
  ['007', '35', 'F', '9,4', 'No'],
];

export const journal = [
  { l: '003', t: 'duplicate removed' },
  { l: '002, age', t: '“24yrs” → 24' },
  { l: '005, age', t: '270 → 27, corrected after going back to the form' },
  { l: '003, Hb', t: '104 g/L → 10.4 g/dL, unit checked on the form' },
  { l: '004, age, and 005, iron', t: 'left missing, information not available' },
  { l: 'Decimals harmonised', t: '11,2 → 11.2; 9,4 → 9.4' },
  { l: 'Coding harmonised', t: 'f, Female → F; Yes → yes; NO, No → no' },
];

const offersEn = {
  Analyse: {
    name: 'Analysis',
    price: `From ${montant(fr.prix.these)}`,
    priceNote: `or from ${montant(fr.prix.memoire)} for a dissertation`,
    for: 'You have a database and you want reliable results.',
    items: [
      'Database cleaning',
      'Descriptive statistics',
      'Statistical tests suited to your objectives',
      'Tables and charts to academic standards',
      'Note interpreting the results',
    ],
  },
  Soutenance: {
    name: 'Defence',
    price: 'On quotation',
    for: 'Full support, from the database to the big day.',
    items: [
      'Everything in the Analysis package',
      'Advanced analyses if needed (regression, survival)',
      'Help with describing your results',
      'Methodological review of your discussion',
      'Defence slides',
      'Preparation for the jury’s questions',
      'Statistical corrections requested up to the defence',
    ],
  },
  'Délai court': {
    name: 'Short deadline',
    price: 'Surcharge',
    for: 'Your submission date is close.',
    items: [
      'Priority handling of your project',
      'Timeframe agreed together before we start, depending on the volume of data',
      'Analyses focused on what the manuscript requires',
      'Frequent contact on WhatsApp',
    ],
  },
};
export const offers = fr.offers.map((o) => ({ ...o, ...offersEn[o.name] }));

export const faq = [
  {
    q: 'I am not comfortable with statistics. Is that a problem?',
    a: 'No. We take care of the technical side (software, calculations, choice of tests) and explain each result to you in plain language, so that you can present and defend it yourself.',
  },
  {
    q: 'How long does it take?',
    a: 'For a database that has already been entered, allow 3 to 5 working days in general. If data entry or the entry form still has to be done, the time depends on the number of forms. The timeframe is always agreed with you before we start.',
  },
  {
    q: 'What if my supervisor or the jury asks for corrections?',
    a: 'Statistical corrections requested on the work we have done (a table to add, a test to redo) are included up to the defence.',
  },
  {
    q: 'Do you write the thesis for me?',
    a: 'No. You remain the author of your thesis. We run the analyses, help you describe the results and review your discussion from a methodological point of view, but the interpretation and the arguments remain yours. That is also what enables you to answer the jury.',
  },
  {
    q: 'Which software do you use?',
    a: 'R, SPSS, Stata and Epi Info for analysis, KoboToolbox and ODK for data collection on smartphones. If your faculty requires a specific software package, we use it and can give you the output files.',
  },
  {
    q: 'Does my data remain confidential?',
    a: 'Yes. Your data is never shared or reused. After the defence, we delete or archive it, as you prefer.',
  },
  {
    q: 'How much does it cost?',
    a: `Our starting prices are published: from ${montant(fr.prix.memoire)} for a dissertation and from ${montant(fr.prix.these)} for a thesis. The final amount depends on the volume of data and the analyses requested. The first conversation is free and you receive a quotation before making any commitment.`,
    link: { href: contact.tarifs, label: 'See the prices' },
  },
];

export const degrees = [
  'Medical thesis',
  'Pharmacy thesis',
  'Dental thesis',
  'DES / specialty dissertation',
  'Doctorate (PhD)',
  'Master’s or bachelor’s degree',
];

const guidesEn = {
  'https://cebistats.com/blog/taille-echantillon-these': 'Calculating the sample size for your thesis',
  'https://cebistats.com/blog/rediger-resultats-these': 'Writing the Results section of a thesis',
  'https://cebistats.com/blog/odds-ratio-risque-relatif-hazard-ratio': 'Odds ratio, relative risk, hazard ratio: which one to choose?',
  'https://cebistats.com/outils': '21 free online statistical tools',
};
export const guides = fr.guides.map((g) => ({ ...g, t: guidesEn[g.href] ?? g.t }));

export const textes = {
  deuxPoints: ':',
  titre: 'ValidThèse | Statistical analysis for health sciences theses, Abidjan',
  description: 'Statistical support for medical, pharmacy and dental theses: protocol, sample size, data entry, analysis in SPSS, R or Stata, preparation for the defence. A CEBI Stats service in Abidjan.',
  organisation: {
    nom: 'ValidThèse by CEBI Stats',
    description: 'Statistical support for health sciences theses: protocol, data entry, analysis, preparation for the defence.',
  },
  commun: {
    aller: 'Skip to content',
    waFlottant: 'Message ValidThèse on WhatsApp',
  },
  entete: {
    accueil: 'ValidThèse, home',
    par: 'by CEBI Stats',
    navigation: 'Main navigation',
    bouton: 'Describe my thesis',
    ouvrir: 'Open the menu',
    fermer: 'Close the menu',
    langue: 'Language: English. Change language',
  },
  hero: {
    lieu: 'Medicine · Pharmacy · Dentistry',
    h1: 'Thesis results you will be able to defend.',
    texte: 'From the protocol to the defence, we take care of the statistical side of your thesis and explain every result to you. You remain the author, and you face the jury knowing what your figures say.',
    whatsapp: 'Message us on WhatsApp',
    etapes: 'Where are you now?',
    gratuit: 'Free first conversation',
    prix: 'Published prices',
    confidentiel: 'Confidential data',
  },
  tableau: {
    numero: 'Table III',
    titre: 'Factors associated with anaemia during pregnancy (n = 312)',
    colonnes: ['Variable', 'n (%)', 'aOR [95% CI]', 'p'],
    lignes: ['Age < 20 years', 'Parity ≥ 3', 'No iron supplementation', 'Fewer than 4 ANC visits'],
    source: 'aOR: adjusted odds ratio (multivariable logistic regression). ANC: antenatal care. Fictitious data.',
    jury: 'What you will tell the jury',
    notes: [
      { k: 'Reading an adjusted odds ratio', t: 'For the same age, parity and number of ANC visits, women without iron supplementation have about 2.4 times the odds of being anaemic.' },
      { k: 'Reading a confidence interval', t: 'The interval [0.8–2.3] contains 1: the association is not significant. We cannot conclude that parity has an effect.' },
      { k: 'Reading a p-value', t: 'p = 0.024 < 0.05: the association is significant. The p-value says nothing about its strength; that is what the odds ratio measures.' },
    ],
  },
  parcours: {
    h2: 'Where are you in your thesis?',
    texte: 'We can step in at any stage. Choose yours to see what we do.',
    onglets: 'Stage of your thesis',
    recevez: 'You receive:',
    devis: 'Request a quote for this stage',
    essayer: 'Try for free (in French):',
  },
  avantApres: {
    kicker: 'Before / after',
    h2: 'From the Excel database to the manuscript table',
    lead: 'Ages entered as “24yrs” or “270”, duplicates, “yes”, “Yes” and “YES” counted as three answers: a thesis database rarely arrives clean.',
    texte: 'Every correction is recorded in a log that you receive with the database. The tables follow the layout expected in health sciences faculties: numbered title, counts, percentages, one decimal place.',
    aide: 'Drag the slider to compare.',
    journal: 'Correction log for this example',
    avant: 'Before',
    avantLong: 'Before: raw Excel database',
    apres: 'After',
    apresLong: 'After: table to academic standards',
    curseur: 'Drag to compare before and after',
    fichier: 'thesis_data_FINAL_v2.xlsx',
    entetes: ['No.', 'Age', 'Sex', 'Hb', 'Iron'],
    numero: 'Table I',
    titre: 'Characteristics of the participants (n = 312)',
    colonnes: ['Variable', 'Count', '%'],
    lignes: ['Age group', '< 20 years', '20–34 years', '≥ 35 years', 'Anaemia (Hb < 11 g/dL)', 'Iron supplementation'],
    source: 'Mean age: 26.4 ± 5.8 years. Fictitious data.',
  },
  formules: {
    h2: 'Three packages',
    lead: 'The price depends on the volume of data and the analyses planned. Describe your topic and we will reply with a precise quotation.',
    lien: 'See the starting prices',
    drapeau: 'The most complete',
    demander: 'Request this package',
    message: (nom) => `Hello ValidThèse, I am interested in the “${nom}” package for my thesis.`,
  },
  regles: {
    kicker: 'Our rules',
    h2: 'Your thesis remains yours',
    lead: 'A jury quickly spots a student who does not understand their own results. Our job is to make you independent with your analysis, not to do it for you without explanation.',
    oui: 'What we do',
    ouiListe: [
      'The statistical analyses, with the reason for each test',
      'An explanation of each result, until it is clear to you',
      'Help with describing the results in the manuscript',
      'A methodological review of your discussion',
    ],
    non: 'What we do not do',
    nonListe: [
      'Write your discussion or your conclusion',
      'Change data to obtain a significant result',
      'Promise a grade: it depends on your work and on the jury',
    ],
  },
  questions: {
    h2: 'Students’ questions',
    avant: 'Another question? Ask us on',
    ou: 'or at',
  },
  contact: {
    h2: 'Your thesis in a few lines',
    lead: 'Your topic, the state of your data, your defence date. We reply with a quotation.',
    email: 'Email',
    ville: 'City',
    nom: 'Full name',
    diplome: 'Degree',
    soutenance: 'Planned defence',
    dates: ['Not set yet', 'In more than 3 months', 'In 1 to 3 months', 'In less than a month'],
    besoin: 'Your topic and what you need',
    exemple: 'E.g. thesis on anaemia in pregnant women, 300 forms entered in Excel, analyses and tables needed.',
    erreur: 'Please enter your name and what you need.',
    envoyerWa: 'Send on WhatsApp',
    envoyerMail: 'Send by email',
    note: 'The form opens WhatsApp or your email application with your message already written. Nothing is stored on this site.',
    message: { bonjour: 'Hello ValidThèse,', nom: 'Name:', diplome: 'Degree:', soutenance: 'Defence:', objet: 'Thesis:' },
  },
  pied: {
    marque: [' is the ', ' service for theses and dissertations in health sciences.'],
    contact: 'Contact',
    guides: 'Free guides (in French)',
    fictif: 'Sample tables on this page: fictitious data',
    confidentialite: 'Privacy',
  },
};
