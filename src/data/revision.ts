export const importantConcepts = [
  {
    chapter: 1,
    title: "La triade avant tout",
    text: "Confidentialité, intégrité, disponibilité : toute mesure de sécurité se rattache à au moins une de ces trois propriétés.",
  },
  {
    chapter: 1,
    title: "Authenticité ≠ non-répudiation",
    text: "L'une vérifie l'origine, l'autre fournit une preuve opposable de l'action.",
  },
  {
    chapter: 2,
    title: "Menace + vulnérabilité = risque",
    text: "Le risque est une anticipation ; l'incident est sa réalisation. L'impact mesure le dégât.",
  },
  {
    chapter: 2,
    title: "Le risque est un cycle",
    text: "Identifier, analyser, traiter, surveiller, réévaluer : jamais une étape unique.",
  },
  {
    chapter: 3,
    title: "Détecter n'est pas bloquer",
    text: "Un IDS alerte, un IPS bloque automatiquement.",
  },
  {
    chapter: 3,
    title: "Chiffrer n'est pas hacher",
    text: "Le chiffrement est réversible avec une clé ; le hachage est une empreinte irréversible.",
  },
];

export const comparisons = [
  {
    title: "Confidentialité · Intégrité · Disponibilité",
    headers: ["Propriété", "Question à poser", "Exemple de violation"],
    rows: [
      ["Confidentialité", "Qui peut voir l'information ?", "Notes envoyées à la mauvaise personne"],
      ["Intégrité", "L'information est-elle fiable ?", "Note modifiée sans traçabilité"],
      ["Disponibilité", "Le service est-il accessible ?", "Serveur indisponible la veille d'un examen"],
    ],
  },
  {
    title: "Authenticité · Non-répudiation · Traçabilité",
    headers: ["Notion", "Ce qu'elle apporte", "Exemple"],
    rows: [
      ["Authenticité", "L'origine déclarée est vérifiée", "Badge étudiant, certificat"],
      ["Non-répudiation", "Une preuve opposable de l'action", "Document signé numériquement"],
      ["Traçabilité", "Un enregistrement des actions", "Journal des connexions à l'ENT"],
    ],
  },
  {
    title: "Identification · Authentification · Autorisation",
    headers: ["Étape", "Action", "Exemple"],
    rows: [
      ["Identification", "Je déclare qui je suis", "Saisie du nom d'utilisateur"],
      ["Authentification", "Je prouve mon identité", "Mot de passe + code MFA"],
      ["Autorisation", "On me donne les droits correspondants", "Accès uniquement à ses propres notes"],
    ],
  },
  {
    title: "Menace · Vulnérabilité · Risque · Incident · Impact",
    headers: ["Notion", "Définition courte", "Dans un scénario de phishing"],
    rows: [
      ["Menace", "Ce qui peut nuire", "E-mail frauduleux"],
      ["Vulnérabilité", "La faiblesse exploitée", "Absence de formation et de MFA"],
      ["Risque", "Possibilité future d'atteinte", "Compte qui pourrait être volé"],
      ["Incident", "Événement réel", "Connexion frauduleuse constatée"],
      ["Impact", "Conséquence", "Accès aux données personnelles"],
    ],
  },
  {
    title: "IDS · IPS",
    headers: ["Critère", "IDS", "IPS"],
    rows: [
      ["Action", "Détecte et alerte", "Détecte et bloque"],
      ["Réaction", "Analyste humain ensuite", "Blocage automatique"],
      ["Risque", "Alertes à trier", "Faux positifs perturbants"],
    ],
  },
  {
    title: "Chiffrement · Hachage · Signature numérique",
    headers: ["Mécanisme", "Réversible", "Objectif"],
    rows: [
      ["Chiffrement", "Oui, avec la clé", "Confidentialité"],
      ["Hachage", "Non", "Intégrité, mots de passe"],
      ["Signature numérique", "Preuve vérifiable", "Authenticité, intégrité, non-répudiation"],
    ],
  },
  {
    title: "Prévention · Détection · Réponse · Récupération",
    headers: ["Fonction", "Moment", "Exemple"],
    rows: [
      ["Prévention", "Avant", "Mises à jour, MFA, formation"],
      ["Détection", "Pendant", "Alerte sur connexion suspecte"],
      ["Réponse", "Pendant / après", "Isoler la machine compromise"],
      ["Récupération", "Après", "Restaurer une sauvegarde saine"],
    ],
  },
];

export const confusions = [
  {
    pair: "Authenticité / Non-répudiation",
    text: "Une signature digitale prouve qui a émis le document (authenticité) et rend l'action impossible à nier (non-répudiation). Un simple badge peut authentifier sans fournir de preuve opposable.",
  },
  {
    pair: "Intégrité / Authenticité",
    text: "Un message peut être intact (intégrité) tout en venant d'un imposteur (authenticité absente). Ce sont deux questions différentes.",
  },
  {
    pair: "Menace / Vulnérabilité",
    text: "La menace est extérieure ou potentielle ; la vulnérabilité est une faiblesse interne. Un pirate est une menace, un logiciel non patché est une vulnérabilité.",
  },
  {
    pair: "Risque / Incident",
    text: "Le risque est une possibilité anticipée ; l'incident est l'événement survenu. Tant que rien ne s'est passé, on parle de risque.",
  },
  {
    pair: "Impact / Vraisemblance",
    text: "L'impact mesure la gravité des conséquences ; la vraisemblance mesure la probabilité. Les deux combinés donnent le niveau de risque.",
  },
  {
    pair: "Identification / Authentification / Autorisation",
    text: "On déclare son identité, on la prouve, puis on reçoit des droits. L'ordre est toujours le même.",
  },
  {
    pair: "IDS / IPS",
    text: "IDS prévient, IPS empêche. L'IPS inclut la détection mais y ajoute le blocage automatique.",
  },
  {
    pair: "Chiffrement / Hachage",
    text: "On déchiffre avec une clé ; on ne peut pas dé-hacher. Les mots de passe sont hachés avec un sel, pas chiffrés.",
  },
  {
    pair: "Sauvegarde / Redondance",
    text: "La sauvegarde permet de revenir en arrière après une perte ; la redondance évite l'arrêt au moment de la panne.",
  },
  {
    pair: "Traçabilité / Non-répudiation",
    text: "Un journal trace les actions ; une signature numérique les rend opposables à leur auteur.",
  },
];

export const checklistItems = [
  { id: "ck-1", label: "Je sais définir sécurité, SSI et cybersécurité", chapter: 1 },
  { id: "ck-2", label: "Je peux expliquer les trois objectifs CIA avec un exemple chacun", chapter: 1 },
  { id: "ck-3", label: "Je distingue authenticité et non-répudiation", chapter: 1 },
  { id: "ck-4", label: "Je connais les six familles d'acteurs", chapter: 1 },
  { id: "ck-5", label: "Je cite les trois composantes et les cinq domaines", chapter: 1 },
  { id: "ck-6", label: "J'explique comment la transformation numérique crée des dépendances", chapter: 2 },
  { id: "ck-7", label: "Je sais ce qu'est le cloud et pourquoi la responsabilité est partagée", chapter: 2 },
  { id: "ck-8", label: "Je connais les risques liés aux objets connectés", chapter: 2 },
  { id: "ck-9", label: "Je distingue ressource, menace, vulnérabilité, risque, incident et impact", chapter: 2 },
  { id: "ck-10", label: "Je connais les cinq étapes de la gestion des risques", chapter: 2 },
  { id: "ck-11", label: "Je peux analyser un scénario de phishing", chapter: 2 },
  { id: "ck-12", label: "Je connais les cinq objectifs de sécurité du chapitre 3", chapter: 3 },
  { id: "ck-13", label: "Je distingue prévention, détection, réponse et récupération", chapter: 3 },
  { id: "ck-14", label: "J'explique la différence entre IDS et IPS", chapter: 3 },
  { id: "ck-15", label: "Je connais les mesures de protection des systèmes et du Wi-Fi", chapter: 3 },
  { id: "ck-16", label: "Je sais différencier identification, authentification et autorisation", chapter: 3 },
  { id: "ck-17", label: "Je peux expliquer MFA et moindres privilèges", chapter: 3 },
  { id: "ck-18", label: "Je distingue chiffrement, hachage et signature numérique", chapter: 3 },
  { id: "ck-19", label: "Je connais sauvegarde, redondance et suppression sécurisée", chapter: 3 },
  { id: "ck-20", label: "Je peux expliquer la défense en profondeur et l'amélioration continue", chapter: 3 },
];
