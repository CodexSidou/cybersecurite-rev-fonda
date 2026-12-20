import type { QuizQuestion } from "./types";

export const questions: QuizQuestion[] = [
  // CHAPITRE 01 — 25 questions
  {
    id: "q1-01",
    chapter: 1,
    difficulty: "facile",
    question: "Dans sa définition générale, la sécurité est…",
    options: [
      "l'absence totale de danger dans toutes les situations",
      "un état de protection contre les menaces, avec un risque jugé acceptable",
      "un ensemble d'outils informatiques de protection",
      "la suppression de toute possibilité d'attaque",
    ],
    correctIndex: 1,
    explanation:
      "La sécurité vise un niveau de protection acceptable : le « risque zéro » n'existe pas dans un environnement réel.",
  },
  {
    id: "q1-02",
    chapter: 1,
    difficulty: "moyen",
    question: "Quelle affirmation distingue correctement SSI et cybersécurité ?",
    options: [
      "La SSI ne concerne que les documents papier.",
      "La cybersécurité est plus large que la SSI.",
      "La SSI couvre aussi le papier, les locaux et les procédures, contrairement à la cybersécurité.",
      "Les deux termes sont strictement identiques.",
    ],
    correctIndex: 2,
    explanation:
      "La sécurité des systèmes d'information englobe tous les supports et procédures ; la cybersécurité se limite aux environnements numériques connectés.",
  },
  {
    id: "q1-03",
    chapter: 1,
    difficulty: "facile",
    question: "La cybersécurité protège principalement…",
    options: [
      "les systèmes, réseaux, applications et données connectés au cyberespace",
      "uniquement les mots de passe des utilisateurs",
      "exclusivement les câbles réseau physiques",
      "les documents imprimés archivés dans une armoire",
    ],
    correctIndex: 0,
    explanation:
      "C'est la branche de la sécurité de l'information dédiée aux systèmes numériques interconnectés.",
  },
  {
    id: "q1-04",
    chapter: 1,
    difficulty: "facile",
    question: "Que signifie l'acronyme CIA en sécurité ?",
    options: [
      "Confidentialité, Intégrité, Authentification",
      "Contrôle, Identification, Autorisation",
      "Confidentialité, Intégrité, Disponibilité",
      "Chiffrement, Identification, Archivage",
    ],
    correctIndex: 2,
    explanation:
      "CIA (ou CID en français) désigne les trois propriétés fondamentales : confidentialité, intégrité, disponibilité.",
  },
  {
    id: "q1-05",
    chapter: 1,
    difficulty: "facile",
    question: "Une fuite de notes d'examen sur Internet viole principalement…",
    options: [
      "la disponibilité",
      "la confidentialité",
      "l'intégrité",
      "la traçabilité",
    ],
    correctIndex: 1,
    explanation:
      "Une divulgation à une personne non autorisée est une atteinte à la confidentialité.",
  },
  {
    id: "q1-06",
    chapter: 1,
    difficulty: "facile",
    question: "Un fichier dont le contenu a été modifié sans autorisation perd…",
    options: ["sa disponibilité", "sa confidentialité", "son intégrité", "sa non-répudiation"],
    correctIndex: 2,
    explanation:
      "L'intégrité garantit que l'information est exacte, complète et non modifiée de façon non autorisée.",
  },
  {
    id: "q1-07",
    chapter: 1,
    difficulty: "facile",
    question: "Un serveur indisponible pendant les inscriptions viole…",
    options: ["la disponibilité", "l'intégrité", "la confidentialité", "l'authenticité"],
    correctIndex: 0,
    explanation:
      "La disponibilité signifie que le service est accessible aux utilisateurs autorisés au moment où ils en ont besoin.",
  },
  {
    id: "q1-08",
    chapter: 1,
    difficulty: "moyen",
    question: "Une attaque qui chiffre des fichiers exige une rançon et coupe le service touche…",
    options: [
      "uniquement la confidentialité",
      "l'intégrité et la disponibilité, et parfois la confidentialité si des données sont exfiltrées",
      "uniquement la disponibilité",
      "aucune propriété de la triade",
    ],
    correctIndex: 1,
    explanation:
      "Un même incident peut violer plusieurs propriétés : altération des fichiers, service interrompu et éventuelle fuite.",
  },
  {
    id: "q1-09",
    chapter: 1,
    difficulty: "moyen",
    question: "L'authenticité répond à quelle question ?",
    options: [
      "Qui peut lire cette information ?",
      "L'information a-t-elle été modifiée ?",
      "Qui a réellement envoyé ou créé cette information ?",
      "Le service est-il accessible ?",
    ],
    correctIndex: 2,
    explanation:
      "L'authenticité porte sur l'origine déclarée d'un message, d'un document ou d'une identité.",
  },
  {
    id: "q1-10",
    chapter: 1,
    difficulty: "moyen",
    question: "La non-répudiation garantit que…",
    options: [
      "personne ne peut lire un message chiffré",
      "un acteur ne peut pas nier avoir réalisé une action, grâce à une preuve",
      "un système ne peut jamais tomber en panne",
      "les données sont toujours exactes",
    ],
    correctIndex: 1,
    explanation:
      "Elle apporte une preuve opposable de l'action, par exemple une signature numérique ou un journal fiable.",
  },
  {
    id: "q1-11",
    chapter: 1,
    difficulty: "difficile",
    question: "Un message est intègre mais envoyé par un imposteur. Que peut-on conclure ?",
    options: [
      "L'intégrité suffit à garantir l'authenticité.",
      "L'intégrité est respectée mais l'authenticité ne l'est pas.",
      "La disponibilité est violée.",
      "La non-répudiation est automatiquement acquise.",
    ],
    correctIndex: 1,
    explanation:
      "Ne pas modifier un message ne prouve pas qui l'a envoyé : authenticité et intégrité sont deux propriétés distinctes.",
  },
  {
    id: "q1-12",
    chapter: 1,
    difficulty: "difficile",
    question: "Quelle différence y a-t-il entre authenticité et non-répudiation ?",
    options: [
      "L'authenticité vérifie l'origine ; la non-répudiation apporte une preuve opposable de l'action.",
      "L'authenticité concerne les fichiers ; la non-répudiation concerne les réseaux.",
      "Ce sont deux synonymes du mot « identité ».",
      "La non-répudiation garantit la disponibilité, pas l'authenticité.",
    ],
    correctIndex: 0,
    explanation:
      "On peut vérifier une identité sans disposer d'une preuve permettant d'opposer l'action à son auteur.",
  },
  {
    id: "q1-13",
    chapter: 1,
    difficulty: "moyen",
    question: "Quel rôle appartient aux éditeurs et prestataires de services ?",
    options: [
      "Définir les lois de la cybersécurité",
      "Livrer des produits sûrs, publier des correctifs et être traçables",
      "Utiliser les systèmes pour travailler",
      "Porter atteinte aux systèmes",
    ],
    correctIndex: 1,
    explanation:
      "Ils font partie de la chaîne de confiance : leur sécurité et leur réactivité conditionnent celle de leurs clients.",
  },
  {
    id: "q1-14",
    chapter: 1,
    difficulty: "facile",
    question: "Que font les autorités dans le domaine de la cybersécurité ?",
    options: [
      "Elles gèrent les incidents à la place des défenseurs.",
      "Elles définissent les obligations légales et contrôlent leur application.",
      "Elles fournissent les mots de passe des utilisateurs.",
      "Elles hébergent toutes les données de l'école.",
    ],
    correctIndex: 1,
    explanation:
      "Les autorités publiques ou réglementaires fixent le cadre légal et peuvent intervenir en cas d'incident ou de fraude.",
  },
  {
    id: "q1-15",
    chapter: 1,
    difficulty: "facile",
    question: "Qui sont les défenseurs ?",
    options: [
      "Les personnes qui attaquent les systèmes",
      "Les utilisateurs qui n'ont pas de formation",
      "Les professionnels chargés de protéger et surveiller les systèmes",
      "Les fournisseurs uniquement",
    ],
    correctIndex: 2,
    explanation:
      "Équipes SSI, administrateurs et analystes mettent en œuvre les mesures et traitent les incidents.",
  },
  {
    id: "q1-16",
    chapter: 1,
    difficulty: "facile",
    question: "Quelles sont les trois composantes de la sécurité ?",
    options: [
      "Matériel, logiciel, réseau",
      "Personnes, processus, technologies",
      "Prévention, détection, réponse",
      "Confidentialité, intégrité, disponibilité",
    ],
    correctIndex: 1,
    explanation:
      "Une protection efficace associe le facteur humain, les procédures et les outils.",
  },
  {
    id: "q1-17",
    chapter: 1,
    difficulty: "moyen",
    question: "Pourquoi un outil de sécurité seul ne suffit-il pas ?",
    options: [
      "Parce que les outils sont toujours gratuits",
      "Parce que les utilisateurs et les procédures comptent aussi",
      "Parce qu'un outil ne peut jamais détecter une attaque",
      "Parce que les outils sont interdits en cybersécurité",
    ],
    correctIndex: 1,
    explanation:
      "Sans formation des personnes ni règles claires, un outil est mal utilisé ou contourné.",
  },
  {
    id: "q1-18",
    chapter: 1,
    difficulty: "facile",
    question: "Laquelle de ces listes contient les cinq domaines de la sécurité ?",
    options: [
      "Physique, réseau, système, applicatif, données",
      "Cloud, mobile, social, web, local",
      "Prévention, détection, réponse, récupération, audit",
      "Identité, accès, chiffrement, sauvegarde, journal",
    ],
    correctIndex: 0,
    explanation:
      "Ces cinq domaines permettent de couvrir tous les points d'exposition d'un système.",
  },
  {
    id: "q1-19",
    chapter: 1,
    difficulty: "facile",
    question: "Un badge contrôlant l'accès à la salle serveur relève du domaine…",
    options: ["réseau", "applicatif", "physique", "données"],
    correctIndex: 2,
    explanation:
      "La sécurité physique protège les locaux et le matériel contre les accès et vols non autorisés.",
  },
  {
    id: "q1-20",
    chapter: 1,
    difficulty: "moyen",
    question: "Le chiffrement du Wi-Fi et la segmentation appartiennent au domaine…",
    options: ["système", "réseau", "physique", "applicatif"],
    correctIndex: 1,
    explanation:
      "La sécurité réseau protège les communications et les infrastructures de transport des données.",
  },
  {
    id: "q1-21",
    chapter: 1,
    difficulty: "moyen",
    question: "La validation des entrées d'un formulaire dans l'ENT relève du domaine…",
    options: ["applicatif", "physique", "données", "système"],
    correctIndex: 0,
    explanation:
      "La sécurité applicative protège le code et les fonctions de l'application contre les abus.",
  },
  {
    id: "q1-22",
    chapter: 1,
    difficulty: "facile",
    question: "La classification et la sauvegarde des notes relèvent du domaine…",
    options: ["réseau", "physique", "données", "système"],
    correctIndex: 2,
    explanation:
      "La sécurité des données porte sur l'information elle-même, quelle que soit sa localisation.",
  },
  {
    id: "q1-23",
    chapter: 1,
    difficulty: "moyen",
    question: "Un dossier papier conservé dans une armoire verrouillée concerne…",
    options: [
      "uniquement la cybersécurité",
      "la SSI et la sécurité de l'information, mais pas spécifiquement la cybersécurité",
      "uniquement la sécurité réseau",
      "aucun domaine de la sécurité",
    ],
    correctIndex: 1,
    explanation:
      "Le support n'est pas numérique connecté : c'est de la SSI et de la sécurité de l'information.",
  },
  {
    id: "q1-24",
    chapter: 1,
    difficulty: "difficile",
    question: "Quelle affirmation est correcte à propos du « risque zéro » ?",
    options: [
      "C'est l'objectif atteignable avec suffisamment d'outils.",
      "C'est un mythe : on vise un niveau de risque acceptable.",
      "C'est imposé par les autorités.",
      "Cela signifie qu'aucune menace n'existe.",
    ],
    correctIndex: 1,
    explanation:
      "Tout système a des vulnérabilités résiduelles ; la démarche de sécurité vise un niveau de risque tolérable.",
  },
  {
    id: "q1-25",
    chapter: 1,
    difficulty: "difficile",
    question: "Quel ensemble regroupe les cinq propriétés étudiées au chapitre 1 ?",
    options: [
      "Confidentialité, intégrité, disponibilité, authenticité, non-répudiation",
      "Confidentialité, intégrité, disponibilité, traçabilité, redondance",
      "Identification, authentification, autorisation, MFA, chiffrement",
      "Prévention, détection, réponse, récupération, supervision",
    ],
    correctIndex: 0,
    explanation:
      "La triade CIA est complétée par l'authenticité et la non-répudiation dans ce chapitre.",
  },

  // CHAPITRE 02 — 25 questions
  {
    id: "q2-01",
    chapter: 2,
    difficulty: "facile",
    question: "Qu'est-ce que l'environnement numérique ?",
    options: [
      "Uniquement Internet",
      "L'ensemble des systèmes, réseaux, services et données numériques interconnectés",
      "Le parc informatique d'une seule salle",
      "Les documents papier numérisés",
    ],
    correctIndex: 1,
    explanation:
      "Il englobe postes, serveurs, réseaux, applications, bases de données et objets connectés.",
  },
  {
    id: "q2-02",
    chapter: 2,
    difficulty: "moyen",
    question: "Quel est le principal bénéfice de la transformation numérique ?",
    options: [
      "La suppression de tous les risques",
      "La dématérialisation, l'automatisation et l'accessibilité des services",
      "L'augmentation du nombre de mots de passe",
      "La fin de la responsabilité de l'organisation",
    ],
    correctIndex: 1,
    explanation:
      "Elle apporte gain de temps et accessibilité, mais crée de nouvelles dépendances à sécuriser.",
  },
  {
    id: "q2-03",
    chapter: 2,
    difficulty: "facile",
    question: "Le cloud computing est un modèle où…",
    options: [
      "les ressources sont fournies à la demande via un réseau par un prestataire",
      "toutes les données sont stockées sur le poste de l'utilisateur",
      "aucune donnée ne circule sur Internet",
      "les ressources ne peuvent jamais évoluer",
    ],
    correctIndex: 0,
    explanation:
      "Les ressources sont mutualisées, évolutives et facturées à l'usage.",
  },
  {
    id: "q2-04",
    chapter: 2,
    difficulty: "difficile",
    question: "Dans le cloud, la responsabilité de la sécurité est…",
    options: [
      "entièrement transférée au prestataire",
      "entièrement conservée par le client",
      "partagée : le client doit notamment configurer correctement accès et données",
      "inexistante car le cloud est sécurisé par définition",
    ],
    correctIndex: 2,
    explanation:
      "Le prestataire sécurise l'infrastructure, mais le client reste responsable de ses données, de ses droits et de ses configurations.",
  },
  {
    id: "q2-05",
    chapter: 2,
    difficulty: "facile",
    question: "Qu'est-ce qu'un objet IoT ?",
    options: [
      "Un serveur sans connexion réseau",
      "Un objet physique connecté capable de collecter ou échanger des données",
      "Un logiciel de chiffrement",
      "Une règle de pare-feu",
    ],
    correctIndex: 1,
    explanation:
      "Caméras, capteurs, badges ou imprimantes connectées font partie de l'Internet des objets.",
  },
  {
    id: "q2-06",
    chapter: 2,
    difficulty: "moyen",
    question: "Pourquoi une caméra connectée avec un mot de passe par défaut est-elle dangereuse ?",
    options: [
      "Elle consomme trop d'électricité",
      "Elle peut servir de point d'entrée au réseau et exposer des flux vidéo",
      "Elle ne peut pas être mise à jour",
      "Elle n'est pas concernée par la cybersécurité",
    ],
    correctIndex: 1,
    explanation:
      "Les identifiants par défaut sont publics : l'objet devient une porte d'entrée vers le réseau de l'école.",
  },
  {
    id: "q2-07",
    chapter: 2,
    difficulty: "facile",
    question: "La dépendance numérique signifie que…",
    options: [
      "les utilisateurs n'ont plus besoin de formation",
      "l'activité s'arrête ou se dégrade si un système critique est indisponible",
      "les systèmes sont tous indépendants",
      "les données sont automatiquement sauvegardées",
    ],
    correctIndex: 1,
    explanation:
      "Plus une organisation repose sur un service, plus son interruption a un impact important.",
  },
  {
    id: "q2-08",
    chapter: 2,
    difficulty: "moyen",
    question: "Un incident chez un prestataire bloque plusieurs services de l'école. C'est un cas de…",
    options: ["dépendance physique", "interdépendance numérique", "non-répudiation", "redondance"],
    correctIndex: 1,
    explanation:
      "L'interdépendance décrit la propagation d'une panne d'un système amont vers tous les services qui en dépendent.",
  },
  {
    id: "q2-09",
    chapter: 2,
    difficulty: "facile",
    question: "Quel enjeu concerne la capacité à continuer ou rétablir l'activité ?",
    options: ["La confidentialité", "La continuité d'activité", "La non-répudiation", "L'authenticité"],
    correctIndex: 1,
    explanation:
      "La continuité d'activité vise à maintenir ou restaurer rapidement les services après un incident.",
  },
  {
    id: "q2-10",
    chapter: 2,
    difficulty: "facile",
    question: "Quels coûts sont associés à un incident de sécurité ?",
    options: [
      "Uniquement le prix du nouveau matériel",
      "Remédiation, interruption, notification, amendes et atteinte à la réputation",
      "Aucun coût si les données sont sauvegardées",
      "Uniquement les salaires des défenseurs",
    ],
    correctIndex: 1,
    explanation:
      "Les conséquences financières sont multiples et souvent supérieures au coût des seules mesures de protection.",
  },
  {
    id: "q2-11",
    chapter: 2,
    difficulty: "facile",
    question: "Dans la gestion des risques, une ressource est…",
    options: [
      "un pirate",
      "un ce qui a de la valeur et doit être protégé",
      "une faiblesse d'un système",
      "une conséquence d'un incident",
    ],
    correctIndex: 1,
    explanation:
      "Données, serveurs, applications, réputation ou personnel sont des ressources (actifs).",
  },
  {
    id: "q2-12",
    chapter: 2,
    difficulty: "facile",
    question: "Qu'est-ce qu'une menace ?",
    options: [
      "Une faiblesse technique",
      "Un événement ou acteur potentiellement nuisible",
      "Une copie de sauvegarde",
      "Le niveau de risque accepté",
    ],
    correctIndex: 1,
    explanation:
      "Pirate, phishing, malware, erreur humaine ou panne sont des menaces.",
  },
  {
    id: "q2-13",
    chapter: 2,
    difficulty: "facile",
    question: "Qu'est-ce qu'une vulnérabilité ?",
    options: [
      "Un attaquant déterminé",
      "Une faiblesse exploitable par une menace",
      "Un incident déjà survenu",
      "Une mesure de protection",
    ],
    correctIndex: 1,
    explanation:
      "Logiciel non mis à jour, mot de passe faible ou absence de formation sont des vulnérabilités.",
  },
  {
    id: "q2-14",
    chapter: 2,
    difficulty: "moyen",
    question: "Le risque se définit comme…",
    options: [
      "l'impact déjà constaté d'un incident",
      "la combinaison de la vraisemblance d'une menace et de son impact potentiel",
      "le nombre de correctifs installés",
      "la liste des attaquants connus",
    ],
    correctIndex: 1,
    explanation:
      "Le risque est une anticipation : il combines probabilité et conséquence, avant que l'événement n'ait lieu.",
  },
  {
    id: "q2-15",
    chapter: 2,
    difficulty: "facile",
    question: "Un incident est…",
    options: [
      "une menace qui n'existe pas encore",
      "un événement réel compromettant une propriété de sécurité",
      "une mesure préventive",
      "un risque accepté",
    ],
    correctIndex: 1,
    explanation:
      "C'est un risque devenu réalité : une atteinte effective à la confidentialité, l'intégrité ou la disponibilité.",
  },
  {
    id: "q2-16",
    chapter: 2,
    difficulty: "facile",
    question: "L'impact d'un incident désigne…",
    options: [
      "la cause technique de l'attaque",
      "la conséquence ou le dégât provoqué",
      "le nom de l'attaquant",
      "la durée de la formation des utilisateurs",
    ],
    correctIndex: 1,
    explanation:
      "Perte de données, arrêt de service, coût et atteinte d'image sont des exemples d'impact.",
  },
  {
    id: "q2-17",
    chapter: 2,
    difficulty: "moyen",
    question: "La vraisemblance dans l'analyse de risque correspond à…",
    options: [
      "au montant de l'amende",
      "à la probabilité qu'une menace exploite une vulnérabilité",
      "au nombre de ressources protégées",
      "au temps de récupération",
    ],
    correctIndex: 1,
    explanation:
      "Avec l'impact, elle permet de classer les risques par priorité.",
  },
  {
    id: "q2-18",
    chapter: 2,
    difficulty: "difficile",
    question: "Une menace existe-t-elle nécessairement un risque ?",
    options: [
      "Oui, toujours",
      "Non, s'il n'existe aucune vulnérabilité exploitable sur une ressource",
      "Oui, mais uniquement si l'attaquant est connu",
      "Non, sauf si un incident a déjà eu lieu",
    ],
    correctIndex: 1,
    explanation:
      "Sans faiblesse, la menace ne peut pas se concrétiser : le risque nécessite menace + vulnérabilité + ressource.",
  },
  {
    id: "q2-19",
    chapter: 2,
    difficulty: "moyen",
    question: "Dans un phishing, l'e-mail frauduleux est…",
    options: ["la ressource", "la vulnérabilité", "la menace", "l'impact"],
    correctIndex: 2,
    explanation:
      "L'e-mail est l'acteur/événement nuisible ; le manque de formation est la vulnérabilité ; le compte compromis est l'incident.",
  },
  {
    id: "q2-20",
    chapter: 2,
    difficulty: "moyen",
    question: "Quel est le bon ordre des étapes de la gestion des risques ?",
    options: [
      "Traiter, identifier, surveiller, analyser, réévaluer",
      "Identifier, analyser et évaluer, traiter, surveiller, réévaluer",
      "Surveiller, traiter, identifier, réévaluer, analyser",
      "Analyser, réévaluer, identifier, traiter, surveiller",
    ],
    correctIndex: 1,
    explanation:
      "On identifie d'abord, puis on évalue, on traite, on surveille et on réévalue régulièrement : c'est un cycle.",
  },
  {
    id: "q2-21",
    chapter: 2,
    difficulty: "moyen",
    question: "Transférer un risque à un prestataire ou à une assurance consiste à…",
    options: [
      "le réduire",
      "l'éviter",
      "le partager ou en confier la charge financière",
      "l'accepter sans mesure",
    ],
    correctIndex: 2,
    explanation:
      "Le transfert ne supprime pas le risque, il en déplace la responsabilité ou l'impact financier.",
  },
  {
    id: "q2-22",
    chapter: 2,
    difficulty: "moyen",
    question: "Pourquoi réévaluer régulièrement les risques ?",
    options: [
      "Parce que les mesures sont toujours inutiles",
      "Parce que le contexte évolue : nouveaux services, nouvelles menaces, incidents",
      "Parce que la loi interdit de les garder",
      "Parce que les risques disparaissent avec le temps",
    ],
    correctIndex: 1,
    explanation:
      "L'analyse doit suivre les changements du système et de l'environnement pour rester pertinente.",
  },
  {
    id: "q2-23",
    chapter: 2,
    difficulty: "facile",
    question: "Un logiciel non mis à jour est…",
    options: ["une menace", "un risque", "une vulnérabilité", "un incident"],
    correctIndex: 2,
    explanation:
      "C'est une faiblesse du système qu'une menace peut exploiter.",
  },
  {
    id: "q2-24",
    chapter: 2,
    difficulty: "difficile",
    question: "Un risque devenu réalité s'appelle…",
    options: ["une vulnérabilité", "une menace", "un incident", "une ressource"],
    correctIndex: 2,
    explanation:
      "L'incident est l'événement réel ; le risque en était l'anticipation.",
  },
  {
    id: "q2-25",
    chapter: 2,
    difficulty: "difficile",
    question: "Quelle situation illustre le mieux l'interdépendance ?",
    options: [
      "Un étudiant oublie son mot de passe.",
      "Un dossier papier est égaré.",
      "La panne du service d'authentification bloque l'ENT, la messagerie et le dépôt de devoirs.",
      "Un ordinateur portable est volé dans une salle.",
    ],
    correctIndex: 2,
    explanation:
      "Un même service amont critique plusieurs services : la défaillance se propage à travers le système.",
  },

  // CHAPITRE 03 — 25 questions
  {
    id: "q3-01",
    chapter: 3,
    difficulty: "facile",
    question: "D'où découle la stratégie de protection ?",
    options: [
      "Du hasard",
      "De l'analyse des risques et de l'importance des ressources",
      "Du nombre d'outils achetés",
      "De l'avis d'un seul utilisateur",
    ],
    correctIndex: 1,
    explanation:
      "On protège en priorité ce qui est le plus critique et ce qui présente les risques les plus élevés.",
  },
  {
    id: "q3-02",
    chapter: 3,
    difficulty: "facile",
    question: "Quels sont les cinq objectifs de sécurité du chapitre 3 ?",
    options: [
      "Confidentialité, intégrité, disponibilité, authenticité, traçabilité",
      "Prévention, détection, réponse, récupération, audit",
      "Identification, authentification, autorisation, MFA, mot de passe",
      "Chiffrement, hachage, signature, sauvegarde, archivage",
    ],
    correctIndex: 0,
    explanation:
      "Les trois objectifs de la triade sont complétés par l'authenticité et la traçabilité.",
  },
  {
    id: "q3-03",
    chapter: 3,
    difficulty: "facile",
    question: "La traçabilité permet de…",
    options: [
      "empêcher toute modification des données",
      "conserver une preuve des actions pour reconstituer les événements",
      "rendre les données illisibles",
      "augmenter la vitesse du réseau",
    ],
    correctIndex: 1,
    explanation:
      "Journaux et historiques permettent d'analyser un incident et d'identifier les actions réalisées.",
  },
  {
    id: "q3-04",
    chapter: 3,
    difficulty: "facile",
    question: "La prévention correspond aux mesures…",
    options: ["après l'incident", "avant l'attaque", "uniquement pendant l'attaque", "jamais appliquées"],
    correctIndex: 1,
    explanation:
      "Mises à jour, formation, MFA et contrôle d'accès visent à empêcher l'attaque.",
  },
  {
    id: "q3-05",
    chapter: 3,
    difficulty: "facile",
    question: "Quelle fonction repère rapidement une anomalie ?",
    options: ["La prévention", "La détection", "La récupération", "L'archivage"],
    correctIndex: 1,
    explanation:
      "La détection s'appuie sur les journaux, la supervision et les systèmes d'alerte.",
  },
  {
    id: "q3-06",
    chapter: 3,
    difficulty: "moyen",
    question: "Isoler une machine compromise fait partie de la fonction…",
    options: ["prévention", "détection", "réponse", "classification"],
    correctIndex: 2,
    explanation:
      "La réponse traite l'incident en cours pour limiter les dégâts.",
  },
  {
    id: "q3-07",
    chapter: 3,
    difficulty: "moyen",
    question: "Restaurer une sauvegarde après une attaque relève de…",
    options: ["la prévention", "la récupération", "la détection", "l'autorisation"],
    correctIndex: 1,
    explanation:
      "La récupération rétablit le fonctionnement normal et intègre les leçons de l'incident.",
  },
  {
    id: "q3-08",
    chapter: 3,
    difficulty: "facile",
    question: "Que signifie IDS ?",
    options: [
      "Intrusion Detection System",
      "Intrusion Defense Service",
      "Identity Data Shield",
      "Internal Data Scan",
    ],
    correctIndex: 0,
    explanation:
      "L'IDS détecte les comportements suspects et génère des alertes sans bloquer automatiquement.",
  },
  {
    id: "q3-09",
    chapter: 3,
    difficulty: "facile",
    question: "Que signifie IPS ?",
    options: [
      "Internet Protection Standard",
      "Intrusion Prevention System",
      "Identity Proof Service",
      "Internal Protocol Security",
    ],
    correctIndex: 1,
    explanation:
      "L'IPS détecte et bloque automatiquement le trafic suspect selon des règles définies.",
  },
  {
    id: "q3-10",
    chapter: 3,
    difficulty: "moyen",
    question: "Quelle est la différence principale entre IDS et IPS ?",
    options: [
      "L'IDS bloque, l'IPS seulement alerte",
      "L'IDS alerte, l'IPS bloque automatiquement",
      "L'IDS protège les données, l'IPS protège les locaux",
      "Il n'y a aucune différence",
    ],
    correctIndex: 1,
    explanation:
      "IDS = détection et alerte ; IPS = détection et blocage automatique.",
  },
  {
    id: "q3-11",
    chapter: 3,
    difficulty: "difficile",
    question: "Quel est le risque principal d'un IPS mal configuré ?",
    options: [
      "Il ne peut jamais générer d'alerte",
      "Il peut bloquer à tort du trafic ou des utilisateurs légitimes",
      "Il supprime automatiquement les sauvegardes",
      "Il rend le chiffrement inutile",
    ],
    correctIndex: 1,
    explanation:
      "Le blocage automatique est puissant mais peut causer des faux positifs perturbant les utilisateurs.",
  },
  {
    id: "q3-12",
    chapter: 3,
    difficulty: "facile",
    question: "Qu'est-ce que la surface d'attaque ?",
    options: [
      "La taille du pare-feu",
      "L'ensemble des points d'interaction possibles avec un système",
      "Le nombre d'utilisateurs formés",
      "La durée de conservation des sauvegardes",
    ],
    correctIndex: 1,
    explanation:
      "Ports, services, comptes et formulaires sont autant de points d'entrée possibles.",
  },
  {
    id: "q3-13",
    chapter: 3,
    difficulty: "facile",
    question: "Un correctif (patch) sert à…",
    options: [
      "augmenter le nombre de comptes",
      "corriger une vulnérabilité connue",
      "supprimer les sauvegardes",
      "changer le mot de passe par défaut du Wi-Fi",
    ],
    correctIndex: 1,
    explanation:
      "Appliquer rapidement les correctifs réduit la fenêtre d'exposition aux attaques connues.",
  },
  {
    id: "q3-14",
    chapter: 3,
    difficulty: "facile",
    question: "Le pare-feu a pour fonction de…",
    options: [
      "chiffrer tous les fichiers",
      "filtrer les communications selon des règles",
      "remplacer les mots de passe",
      "stocker les journaux indéfiniment",
    ],
    correctIndex: 1,
    explanation:
      "Il autorise le trafic légitime et bloque le trafic indésirable.",
  },
  {
    id: "q3-15",
    chapter: 3,
    difficulty: "moyen",
    question: "Quel est l'intérêt de la segmentation réseau ?",
    options: [
      "Rendre tous les ordinateurs identiques",
      "Limiter la propagation d'une attaque entre zones",
      "Supprimer les journaux",
      "Augmenter le nombre de mots de passe",
    ],
    correctIndex: 1,
    explanation:
      "En isolant les zones, un attaquant qui compromet l'une d'elles ne peut pas accéder directement aux autres.",
  },
  {
    id: "q3-16",
    chapter: 3,
    difficulty: "facile",
    question: "Pour sécuriser le Wi-Fi d'une école, on privilégie…",
    options: [
      "WPA2/WPA3, un mot de passe robuste et un réseau invité séparé",
      "un réseau ouvert sans mot de passe",
      "le partage du mot de passe avec tous les étudiants",
      "la désactivation du chiffrement pour plus de rapidité",
    ],
    correctIndex: 0,
    explanation:
      "Le chiffrement, un secret bien géré et la séparation des invités réduisent l'exposition du réseau.",
  },
  {
    id: "q3-17",
    chapter: 3,
    difficulty: "moyen",
    question: "Pour protéger des objets connectés, il faut notamment…",
    options: [
      "conserver leurs identifiants par défaut",
      "les isoler sur un réseau dédié et changer leurs identifiants",
      "les connecter au réseau des serveurs de notes",
      "ignorer leurs mises à jour",
    ],
    correctIndex: 1,
    explanation:
      "Changer les identifiants, désactiver les fonctions inutiles, isoler et mettre à jour sont les réflexes clés.",
  },
  {
    id: "q3-18",
    chapter: 3,
    difficulty: "facile",
    question: "Saisir son nom d'utilisateur, c'est…",
    options: ["s'authentifier", "s'identifier", "être autorisé", "se chiffrer"],
    correctIndex: 1,
    explanation:
      "L'identification déclare l'identité ; l'authentification la prouve ensuite.",
  },
  {
    id: "q3-19",
    chapter: 3,
    difficulty: "facile",
    question: "Présenter un mot de passe ou un code à usage unique, c'est…",
    options: ["s'identifier", "s'authentifier", "classer une donnée", "archiver un journal"],
    correctIndex: 1,
    explanation:
      "L'authentification vérifie l'identité déclarée à l'aide d'une preuve.",
  },
  {
    id: "q3-20",
    chapter: 3,
    difficulty: "facile",
    question: "Le fait qu'un enseignant puisse modifier uniquement les notes de ses classes illustre…",
    options: [
      "l'authentification multifacteur",
      "l'autorisation et les moindres privilèges",
      "la non-répudiation",
      "la redondance",
    ],
    correctIndex: 1,
    explanation:
      "Après authentification, les droits accordés sont limités au strict nécessaire.",
  },
  {
    id: "q3-21",
    chapter: 3,
    difficulty: "moyen",
    question: "La MFA combine au moins…",
    options: [
      "deux facteurs de même type",
      "deux facteurs de types différents (savoir, posséder, être)",
      "trois mots de passe",
      "un mot de passe et une question secrète seulement",
    ],
    correctIndex: 1,
    explanation:
      "Mélanger « ce que je sais », « ce que je possède » et « ce que je suis » réduit fortement le risque de compromission.",
  },
  {
    id: "q3-22",
    chapter: 3,
    difficulty: "moyen",
    question: "Le principe des moindres privilèges implique de…",
    options: [
      "donner les droits administrateur à tout le monde",
      "n'accorder que les droits nécessaires à la tâche",
      "utiliser le même compte pour tous les services",
      "supprimer tous les journaux d'accès",
    ],
    correctIndex: 1,
    explanation:
      "Limiter les droits réduit l'impact d'une erreur ou d'une compromission de compte.",
  },
  {
    id: "q3-23",
    chapter: 3,
    difficulty: "moyen",
    question: "Le chiffrement est…",
    options: [
      "irréversible et sert à vérifier l'intégrité",
      "réversible avec la clé et protège la confidentialité",
      "une méthode de suppression des données",
      "un type de journal d'activité",
    ],
    correctIndex: 1,
    explanation:
      "On déchiffre avec la clé ; c'est la différence fondamentale avec le hachage.",
  },
  {
    id: "q3-24",
    chapter: 3,
    difficulty: "difficile",
    question: "Le hachage est…",
    options: [
      "réversible avec une clé secrète",
      "irréversible et utilisé pour vérifier l'intégrité ou stocker des mots de passe",
      "égal à la signature numérique",
      "une sauvegarde chiffrée",
    ],
    correctIndex: 1,
    explanation:
      "Une empreinte ne permet pas de retrouver les données d'origine : on ne « dé-hache » pas.",
  },
  {
    id: "q3-25",
    chapter: 3,
    difficulty: "moyen",
    question: "La défense en profondeur consiste à…",
    options: [
      "installer un seul outil très puissant",
      "empiler plusieurs couches complémentaires pour qu'une défaillance ne suffise pas",
      "supprimer toutes les procédures",
      "ne former que les administrateurs",
    ],
    correctIndex: 1,
    explanation:
      "Chaque couche ralentit ou arrête l'attaque : formation, accès, MFA, réseau, chiffrement, journaux, sauvegardes.",
  },
];

export const questionsByChapter = (chapter: number) =>
  questions.filter((question) => question.chapter === chapter);

export const getQuestionById = (id: string) =>
  questions.find((question) => question.id === id);
