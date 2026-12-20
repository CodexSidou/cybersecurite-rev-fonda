import type { Flashcard } from "./types";

export const flashcards: Flashcard[] = [
  // Chapitre 1 — 20 fiches
  {
    id: "c1-f01",
    chapter: 1,
    tag: "Définitions",
    question: "Que signifie la sécurité au sens général ?",
    answer:
      "Un état dans lequel un bien, une personne ou un système est protégé contre les menaces, avec un niveau de risque jugé acceptable (pas « zéro risque »).",
  },
  {
    id: "c1-f02",
    chapter: 1,
    tag: "Définitions",
    question: "Définir la sécurité de l'information.",
    answer:
      "Protection de l'information et des systèmes qui la traitent, afin de préserver sa confidentialité, son intégrité et sa disponibilité, quelle que soit sa forme (papier, numérique, orale).",
  },
  {
    id: "c1-f03",
    chapter: 1,
    tag: "Définitions",
    question: "Que recouvre la sécurité des systèmes d'information (SSI) ?",
    answer:
      "L'ensemble des mesures techniques, organisationnelles et humaines protégeant les systèmes d'information d'une organisation pour assurer la continuité et la qualité de son fonctionnement.",
  },
  {
    id: "c1-f04",
    chapter: 1,
    tag: "Définitions",
    question: "Quelle est la différence entre SSI et cybersécurité ?",
    answer:
      "La SSI est plus large : elle couvre aussi le papier, les locaux et les procédures. La cybersécurité concerne spécifiquement les systèmes, réseaux, applications et données connectés au cyberespace.",
  },
  {
    id: "c1-f05",
    chapter: 1,
    tag: "Triade CIA",
    question: "Que garantit la confidentialité ?",
    answer:
      "Que l'information n'est accessible qu'aux personnes, processus ou systèmes autorisés. Sa violation est une divulgation ou une fuite.",
  },
  {
    id: "c1-f06",
    chapter: 1,
    tag: "Triade CIA",
    question: "Que garantit l'intégrité ?",
    answer:
      "Que l'information est exacte, complète et n'a pas été modifiée de façon non autorisée, accidentelle ou intentionnelle.",
  },
  {
    id: "c1-f07",
    chapter: 1,
    tag: "Triade CIA",
    question: "Que garantit la disponibilité ?",
    answer:
      "Que l'information et les services sont accessibles aux utilisateurs autorisés au moment où ils en ont besoin.",
  },
  {
    id: "c1-f08",
    chapter: 1,
    tag: "Triade CIA",
    question: "Que signifient CIA et CID ?",
    answer:
      "Confidentiality, Integrity, Availability en anglais ; Confidentialité, Intégrité, Disponibilité en français. Ce sont les trois propriétés fondamentales de la sécurité.",
  },
  {
    id: "c1-f09",
    chapter: 1,
    tag: "Propriétés",
    question: "Définir l'authenticité.",
    answer:
      "Propriété garantissant qu'une information, un document, un message ou une identité provient bien de la source annoncée : « Qui a réellement envoyé ceci ? »",
  },
  {
    id: "c1-f10",
    chapter: 1,
    tag: "Propriétés",
    question: "Définir la non-répudiation.",
    answer:
      "Propriété empêchant un acteur de nier avoir réalisé une action ou envoyé un message, grâce à une preuve opposable (signature numérique, journal fiable).",
  },
  {
    id: "c1-f11",
    chapter: 1,
    tag: "Distinctions",
    question: "Authenticité ou non-répudiation : quelle différence ?",
    answer:
      "L'authenticité vérifie l'origine déclarée ; la non-répudiation apporte la preuve de l'action, opposable à un tiers. On peut authentifier sans pouvoir prouver l'action.",
  },
  {
    id: "c1-f12",
    chapter: 1,
    tag: "Acteurs",
    question: "Qui sont les six familles d'acteurs de la cybersécurité ?",
    answer:
      "Les organisations, les utilisateurs, les défenseurs, les éditeurs de logiciels et prestataires de services, les autorités et les attaquants.",
  },
  {
    id: "c1-f13",
    chapter: 1,
    tag: "Acteurs",
    question: "Quel est le rôle des défenseurs ?",
    answer:
      "Ils mettent en œuvre les mesures de protection, administrent les systèmes, analysent les alertes et gèrent les incidents (équipe SSI, administrateurs, analystes).",
  },
  {
    id: "c1-f14",
    chapter: 1,
    tag: "Acteurs",
    question: "Pourquoi les utilisateurs sont-ils un maillon clé ?",
    answer:
      "Ils bénéficient de la sécurité mais peuvent aussi l'affaiblir : mot de passe faible, partage de compte, clic sur un lien frauduleux, erreur de configuration.",
  },
  {
    id: "c1-f15",
    chapter: 1,
    tag: "Composantes",
    question: "Quelles sont les trois composantes de la sécurité ?",
    answer:
      "Les personnes (formation, responsabilités), les processus (règles, procédures) et les technologies (outils). Une protection durable combine les trois.",
  },
  {
    id: "c1-f16",
    chapter: 1,
    tag: "Domaines",
    question: "Quels sont les cinq domaines de la sécurité ?",
    answer:
      "Physique, réseau, système, applicatif et données. Chaque domaine couvre une partie du système et ses propres mesures de protection.",
  },
  {
    id: "c1-f17",
    chapter: 1,
    tag: "Domaines",
    question: "Que protège la sécurité physique ?",
    answer:
      "Les locaux, le matériel et les accès matériels : serrures, badges, caméras, contrôle des visiteurs, protection contre le vol ou la destruction.",
  },
  {
    id: "c1-f18",
    chapter: 1,
    tag: "Domaines",
    question: "Que protège la sécurité applicative ?",
    answer:
      "Les applications et leur code : validation des entrées, correction des vulnérabilités, tests et gestion des droits dans l'application.",
  },
  {
    id: "c1-f19",
    chapter: 1,
    tag: "Exemples",
    question: "Un serveur non mis à jour exploité par un pirate : quels domaines ?",
    answer:
      "Sécurité système (serveur) et sécurité réseau/applicative selon le vecteur, avec un impact sur la sécurité des données hébergées.",
  },
  {
    id: "c1-f20",
    chapter: 1,
    tag: "Distinctions",
    question: "Un message intègre est-il forcément authentique ?",
    answer:
      "Non. Il peut n'avoir subi aucune modification (intégrité) tout en ayant été envoyé par un imposteur (authenticité absente). La signature numérique couvre les deux.",
  },

  // Chapitre 2 — 20 fiches
  {
    id: "c2-f01",
    chapter: 2,
    tag: "Contexte",
    question: "Définir l'environnement numérique.",
    answer:
      "L'ensemble des systèmes, réseaux, services et données numériques interconnectés : postes, serveurs, Internet, applications, bases de données, objets connectés.",
  },
  {
    id: "c2-f02",
    chapter: 2,
    tag: "Contexte",
    question: "Qu'est-ce que la transformation numérique ?",
    answer:
      "L'adoption du numérique par une organisation pour modifier ses processus et ses services : dématérialisation, automatisation, accès en ligne, avec de nouvelles dépendances.",
  },
  {
    id: "c2-f03",
    chapter: 2,
    tag: "Contexte",
    question: "Quel risque majeur accompagne la transformation numérique ?",
    answer:
      "La concentration des données et la dépendance aux services en ligne : une erreur d'accès ou une panne peut toucher simultanément un grand nombre de personnes.",
  },
  {
    id: "c2-f04",
    chapter: 2,
    tag: "Cloud",
    question: "Définir le cloud computing.",
    answer:
      "Un modèle où des ressources informatiques sont fournies à la demande via un réseau par un prestataire. Les ressources sont mutualisées, évolutives et facturées à l'usage.",
  },
  {
    id: "c2-f05",
    chapter: 2,
    tag: "Cloud",
    question: "Pourquoi le cloud ne garantit-il pas automatiquement la sécurité ?",
    answer:
      "La responsabilité est partagée : une mauvaise configuration des droits d'accès, un partage public ou une clé mal gérée expose les données malgré l'hébergement chez un prestataire.",
  },
  {
    id: "c2-f06",
    chapter: 2,
    tag: "IoT",
    question: "Qu'est-ce que l'Internet des objets (IoT) ?",
    answer:
      "Des objets physiques connectés à un réseau, capables de collecter, échanger ou recevoir des données : caméras, capteurs, badges, imprimantes.",
  },
  {
    id: "c2-f07",
    chapter: 2,
    tag: "IoT",
    question: "Pourquoi les objets connectés sont-ils risqués ?",
    answer:
      "Ils ont souvent des identifiants par défaut, peu de mises à jour et des fonctions inutiles activées : ils servent de point d'entrée et collectent des données parfois personnelles.",
  },
  {
    id: "c2-f08",
    chapter: 2,
    tag: "Dépendance",
    question: "Définir la dépendance numérique.",
    answer:
      "Le fait que l'activité d'une organisation s'arrête ou se dégrade si un système ou un service numérique critique devient indisponible.",
  },
  {
    id: "c2-f09",
    chapter: 2,
    tag: "Dépendance",
    question: "Définir l'interdépendance numérique.",
    answer:
      "Le fait que les systèmes dépendent les uns des autres et de prestataires : une panne amont se propage à tous les services qui en dépendent.",
  },
  {
    id: "c2-f10",
    chapter: 2,
    tag: "Enjeux",
    question: "Quels sont les cinq grands enjeux de la cybersécurité ?",
    answer:
      "La protection des données, la continuité d'activité, les coûts financiers, la confiance et les conséquences des incidents (techniques, juridiques, réputationnelles, humaines).",
  },
  {
    id: "c2-f11",
    chapter: 2,
    tag: "Vocabulaire",
    question: "Qu'est-ce qu'une ressource (actif) ?",
    answer:
      "Ce qui a de la valeur pour l'organisation et doit être protégé : données, serveur, application, réputation, personnel.",
  },
  {
    id: "c2-f12",
    chapter: 2,
    tag: "Vocabulaire",
    question: "Qu'est-ce qu'une menace ?",
    answer:
      "Un événement ou acteur potentiellement nuisible qui peut exploiter une faiblesse : pirate, phishing, malware, erreur humaine, panne, catastrophe.",
  },
  {
    id: "c2-f13",
    chapter: 2,
    tag: "Vocabulaire",
    question: "Qu'est-ce qu'une vulnérabilité ?",
    answer:
      "Une faiblesse d'un système, d'une procédure ou d'une organisation exploitable par une menace : logiciel non mis à jour, mot de passe faible, absence de formation.",
  },
  {
    id: "c2-f14",
    chapter: 2,
    tag: "Vocabulaire",
    question: "Définir le risque.",
    answer:
      "La combinaison de la vraisemblance qu'une menace exploite une vulnérabilité et de son impact potentiel. C'est une possibilité future, pas encore un événement.",
  },
  {
    id: "c2-f15",
    chapter: 2,
    tag: "Vocabulaire",
    question: "Définir un incident.",
    answer:
      "Un événement réel qui compromet la confidentialité, l'intégrité ou la disponibilité d'une ressource : c'est un risque devenu réalité.",
  },
  {
    id: "c2-f16",
    chapter: 2,
    tag: "Vocabulaire",
    question: "Impact et vraisemblance : quelle différence ?",
    answer:
      "L'impact est la conséquence (le dégât) d'un incident ; la vraisemblance est la probabilité que la menace se concrétise. Les deux déterminent le niveau de risque.",
  },
  {
    id: "c2-f17",
    chapter: 2,
    tag: "Gestion des risques",
    question: "Quelles sont les cinq étapes de la gestion des risques ?",
    answer:
      "Identifier, analyser et évaluer, traiter, surveiller, réévaluer. C'est un cycle continu.",
  },
  {
    id: "c2-f18",
    chapter: 2,
    tag: "Gestion des risques",
    question: "Quatre façons de traiter un risque ?",
    answer:
      "Le réduire (mesures), l'éviter (supprimer l'activité), le transférer (assurance, prestataire) ou l'accepter s'il est jugé tolérable.",
  },
  {
    id: "c2-f19",
    chapter: 2,
    tag: "Distinctions",
    question: "Une menace suffit-elle à créer un risque ?",
    answer:
      "Non : sans vulnérabilité exploitable, la menace ne peut pas se concrétiser. Le risque apparaît quand une menace rencontre une vulnérabilité touchant une ressource.",
  },
  {
    id: "c2-f20",
    chapter: 2,
    tag: "Exemples",
    question: "Dans un phishing, où sont la menace, la vulnérabilité et l'incident ?",
    answer:
      "Menace = e-mail frauduleux ; vulnérabilité = absence de formation ou de MFA ; risque = compromission possible d'un compte ; incident = connexion frauduleuse constatée.",
  },

  // Chapitre 3 — 20 fiches
  {
    id: "c3-f01",
    chapter: 3,
    tag: "Stratégie",
    question: "Comment passe-t-on de l'analyse du risque à la protection ?",
    answer:
      "On classe les ressources par importance, on priorise les risques, puis on choisit des mesures proportionnées (réduire, éviter, transférer, accepter) et on vérifie leur application.",
  },
  {
    id: "c3-f02",
    chapter: 3,
    tag: "Objectifs",
    question: "Quels sont les cinq objectifs de sécurité ?",
    answer:
      "Confidentialité, intégrité, disponibilité, authenticité et traçabilité.",
  },
  {
    id: "c3-f03",
    chapter: 3,
    tag: "Objectifs",
    question: "Que garantit la traçabilité ?",
    answer:
      "La conservation d'une preuve des actions (journaux, historique) pour reconstituer les événements et responsabiliser les acteurs.",
  },
  {
    id: "c3-f04",
    chapter: 3,
    tag: "Fonctions",
    question: "Quelles sont les quatre fonctions de défense ?",
    answer:
      "Prévention (avant), détection (pendant), réponse (pendant/après) et récupération (après l'incident).",
  },
  {
    id: "c3-f05",
    chapter: 3,
    tag: "Fonctions",
    question: "Quelle est la différence entre réponse et récupération ?",
    answer:
      "La réponse traite l'incident en cours (isoler, révoquer, analyser) ; la récupération rétablit le fonctionnement normal (restaurer, corriger, tirer les leçons).",
  },
  {
    id: "c3-f06",
    chapter: 3,
    tag: "IDS / IPS",
    question: "Que signifie IDS ?",
    answer:
      "Intrusion Detection System : système qui détecte les comportements suspects et génère une alerte, sans bloquer automatiquement.",
  },
  {
    id: "c3-f07",
    chapter: 3,
    tag: "IDS / IPS",
    question: "Que signifie IPS ?",
    answer:
      "Intrusion Prevention System : système qui détecte les anomalies et bloque automatiquement le trafic ou l'action suspecte selon des règles définies.",
  },
  {
    id: "c3-f08",
    chapter: 3,
    tag: "IDS / IPS",
    question: "Quelle est la différence clé entre IDS et IPS ?",
    answer:
      "IDS = je vois et je préviens (alerte) ; IPS = je vois et j'empêche (blocage automatique). L'IPS inclut la détection.",
  },
  {
    id: "c3-f09",
    chapter: 3,
    tag: "Protection",
    question: "Définir la surface d'attaque.",
    answer:
      "L'ensemble des points d'interaction possibles avec un système : ports, services, comptes, formulaires, interfaces. Plus elle est grande, plus les opportunités d'attaque sont nombreuses.",
  },
  {
    id: "c3-f10",
    chapter: 3,
    tag: "Protection",
    question: "Qu'est-ce qu'un correctif (patch) ?",
    answer:
      "Une modification ciblée corrigeant une vulnérabilité connue. L'appliquer rapidement réduit la fenêtre d'exposition.",
  },
  {
    id: "c3-f11",
    chapter: 3,
    tag: "Protection",
    question: "Que fait un pare-feu ?",
    answer:
      "Il filtre les communications selon des règles définies pour autoriser le trafic légitime et bloquer le trafic indésirable.",
  },
  {
    id: "c3-f12",
    chapter: 3,
    tag: "Protection",
    question: "Qu'est-ce que la segmentation réseau ?",
    answer:
      "Le découpage du réseau en zones distinctes pour limiter la propagation d'une attaque et contrôler les flux entre zones.",
  },
  {
    id: "c3-f13",
    chapter: 3,
    tag: "Identité",
    question: "Identification, authentification, autorisation : ordre et définition ?",
    answer:
      "Identification = déclarer qui on est ; authentification = prouver son identité ; autorisation = obtenir les droits correspondants. L'ordre est toujours identification → authentification → autorisation.",
  },
  {
    id: "c3-f14",
    chapter: 3,
    tag: "Identité",
    question: "Qu'est-ce que la MFA ?",
    answer:
      "Authentification multifacteur : combinaison d'au moins deux facteurs parmi « ce que je sais » (mot de passe), « ce que je possède » (téléphone, clé) et « ce que je suis » (biométrie).",
  },
  {
    id: "c3-f15",
    chapter: 3,
    tag: "Identité",
    question: "Énoncer le principe des moindres privilèges.",
    answer:
      "Accorder à chaque utilisateur ou processus uniquement les droits nécessaires à sa tâche, et rien de plus. Cela limite l'impact d'une compromission.",
  },
  {
    id: "c3-f16",
    chapter: 3,
    tag: "Données",
    question: "Chiffrement ou hachage : quelle différence ?",
    answer:
      "Le chiffrement est réversible avec la clé et protège la confidentialité. Le hachage est irréversible et sert à vérifier l'intégrité ou à stocker des mots de passe.",
  },
  {
    id: "c3-f17",
    chapter: 3,
    tag: "Données",
    question: "Que apporte une signature numérique ?",
    answer:
      "Authenticité de l'émetteur, intégrité du document et non-répudiation (preuve opposable de l'action).",
  },
  {
    id: "c3-f18",
    chapter: 3,
    tag: "Données",
    question: "Sauvegarde et redondance : rôles distincts ?",
    answer:
      "La sauvegarde permet de restaurer des données perdues ou chiffrées ; la redondance maintient la disponibilité en dupliquant des composants ou services.",
  },
  {
    id: "c3-f19",
    chapter: 3,
    tag: "Stratégie",
    question: "Définir la défense en profondeur.",
    answer:
      "Empiler plusieurs couches de sécurité complémentaires pour qu'une seule défaillance ne compromette pas tout le système.",
  },
  {
    id: "c3-f20",
    chapter: 3,
    tag: "Amélioration",
    question: "Pourquoi la sécurité est-elle un processus continu ?",
    answer:
      "Les menaces et les systèmes évoluent : il faut surveiller les journaux, tester les sauvegardes, réévaluer les risques, mettre à jour les politiques et tirer les leçons des incidents.",
  },
];

export const flashcardsByChapter = (chapter: number) =>
  flashcards.filter((card) => card.chapter === chapter);
