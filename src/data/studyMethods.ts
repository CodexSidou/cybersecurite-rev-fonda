export interface StudyTask {
  id: string;
  label: string;
  href: string;
}

export interface StudyDay {
  id: string;
  label: string;
  title: string;
  tasks: StudyTask[];
}

export const studyPlan: StudyDay[] = [
  {
    id: "lundi",
    label: "Lundi",
    title: "Chapitre 1 — Bases",
    tasks: [
      { id: "lundi-cours", label: "Lire le chapitre 1", href: "/lecons#chapitre-1" },
      { id: "lundi-fiches", label: "Réviser les 20 fiches du chapitre 1", href: "/fiches?chapitre=1" },
      { id: "lundi-quiz", label: "Faire 10 questions du chapitre 1", href: "/quiz?chapitre=1" },
    ],
  },
  {
    id: "mardi",
    label: "Mardi",
    title: "Chapitre 2 — Enjeux",
    tasks: [
      { id: "mardi-cours", label: "Lire le chapitre 2", href: "/lecons#chapitre-2" },
      { id: "mardi-fiches", label: "Réviser les 20 fiches du chapitre 2", href: "/fiches?chapitre=2" },
      { id: "mardi-quiz", label: "Faire 10 questions du chapitre 2", href: "/quiz?chapitre=2" },
    ],
  },
  {
    id: "mercredi",
    label: "Mercredi",
    title: "Chapitre 3 — Stratégies",
    tasks: [
      { id: "mercredi-cours", label: "Lire le chapitre 3", href: "/lecons#chapitre-3" },
      { id: "mercredi-fiches", label: "Réviser les 20 fiches du chapitre 3", href: "/fiches?chapitre=3" },
      { id: "mercredi-quiz", label: "Faire 10 questions du chapitre 3", href: "/quiz?chapitre=3" },
    ],
  },
  {
    id: "jeudi",
    label: "Jeudi",
    title: "Mixage et confusions",
    tasks: [
      { id: "jeudi-quiz", label: "Quiz mélangé chapitres 1 et 2", href: "/quiz" },
      { id: "jeudi-confusions", label: "Relire les confusions fréquentes", href: "/outils?onglet=confusions" },
      { id: "jeudi-feynman", label: "Expliquer 3 notions à voix haute", href: "/outils?onglet=methodes" },
    ],
  },
  {
    id: "vendredi",
    label: "Vendredi",
    title: "Scénarios pratiques",
    tasks: [
      { id: "vendredi-scenarios", label: "Analyser 4 scénarios", href: "/scenarios" },
      { id: "vendredi-quiz", label: "Quiz du chapitre 3", href: "/quiz?chapitre=3" },
      { id: "vendredi-erreurs", label: "Noter 3 erreurs dans le journal", href: "/outils?onglet=methodes" },
    ],
  },
  {
    id: "samedi",
    label: "Samedi",
    title: "Examen blanc",
    tasks: [
      { id: "samedi-examen", label: "Passer l'examen 20 questions / 30 min", href: "/examen" },
      { id: "samedi-correction", label: "Relire la correction détaillée", href: "/examen" },
      { id: "samedi-note", label: "Noter ton score dans ta progression", href: "/progression" },
    ],
  },
  {
    id: "dimanche",
    label: "Dimanche",
    title: "Consolidation",
    tasks: [
      { id: "dimanche-fiches", label: "Refaire les fiches non maîtrisées", href: "/fiches" },
      { id: "dimanche-erreurs", label: "Relire tout le journal des erreurs", href: "/outils?onglet=methodes" },
      { id: "dimanche-checklist", label: "Vérifier la checklist de connaissances", href: "/outils?onglet=checklist" },
    ],
  },
];

export const routineSteps: StudyTask[] = [
  { id: "routine-fiches", label: "5 min — 10 fiches de révision", href: "/fiches" },
  { id: "routine-quiz", label: "10 min — 10 questions de quiz", href: "/quiz" },
  { id: "routine-erreurs", label: "5 min — relire ses erreurs", href: "/outils?onglet=methodes" },
];

export const feynmanPrompts = [
  {
    id: "ssi-cyber",
    concept: "SSI vs cybersécurité",
    hint: "Explique pourquoi la SSI est plus large et donne un exemple papier / numérique.",
  },
  {
    id: "cia",
    concept: "Triade CIA",
    hint: "Confidentialité, intégrité, disponibilité : donne un exemple pour chacune.",
  },
  {
    id: "risque",
    concept: "Menace, vulnérabilité et risque",
    hint: "Distingue le danger, la faiblesse et la conséquence potentielle.",
  },
  {
    id: "auth",
    concept: "Authentification vs autorisation",
    hint: "Qui es-tu ? / Qu'as-tu le droit de faire ? Donne un exemple d'ENT.",
  },
  {
    id: "ids-ips",
    concept: "IDS vs IPS",
    hint: "L'un détecte, l'autre bloque. Précise le positionnement sur le réseau.",
  },
  {
    id: "backup-redondance",
    concept: "Sauvegarde vs redondance",
    hint: "Une restaure après coup, l'autre évite l'arrêt immédiat.",
  },
  {
    id: "defense",
    concept: "Défense en profondeur",
    hint: "Pourquoi empiler plusieurs protections plutôt qu'une seule ?",
  },
  {
    id: "incident",
    concept: "Incident de sécurité",
    hint: "Explique la différence entre événement, incident et crise.",
  },
];
