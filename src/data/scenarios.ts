import type { Scenario } from "./types";

export const scenarios: Scenario[] = [
  {
    id: "s-notes",
    chapter: 2,
    title: "Accès non autorisé aux notes",
    context:
      "Un étudiant découvre qu'il peut ouvrir le dossier de notes de toute sa promotion depuis son espace personnel : les droits ont été mal configurés lors de la mise à jour de l'ENT.",
    answer: {
      problem:
        "Une personne non autorisée peut consulter des données confidentielles : les droits d'accès à la base de notes sont incorrectement attribués.",
      objective: "Confidentialité des données (et intégrité de la configuration des accès).",
      classification:
        "Menace : accès non autorisé. Vulnérabilité : erreur de configuration des droits. La mauvaise configuration est bien une faiblesse du système, pas une attaque en soi.",
      risk: "Divulgation des notes de toute une promotion, atteinte à la vie privée, perte de confiance et possible sanction pour l'établissement.",
      protection:
        "Corriger immédiatement les droits, appliquer le principe des moindres privilèges, vérifier les accès par profil, journaliser les consultations et tester les permissions après chaque mise à jour.",
    },
    explanation:
      "C'est un incident si l'accès a effectivement eu lieu : le risque s'est concrétisé. La cause est une vulnérabilité de configuration, pas un pirate.",
  },
  {
    id: "s-serveur",
    chapter: 2,
    title: "Serveur de l'école indisponible",
    context:
      "La veille de la remise des résultats, le serveur de l'ENT ne répond plus. Les sauvegardes existent mais n'ont jamais été testées. Les étudiants ne peuvent plus accéder à leurs devoirs.",
    answer: {
      problem: "Le service numérique critique est interrompu ; la disponibilité est compromise.",
      objective: "Disponibilité (et continuité d'activité).",
      classification:
        "Menace : panne matérielle ou incident technique. Vulnérabilité : absence de test de restauration et de redondance.",
      risk: "Perturbation des examens, stress des étudiants, perte de confiance et coût de remédiation.",
      protection:
        "Restaurer depuis une sauvegarde vérifiée, mettre en place une redondance, tester régulièrement les restaurations, superviser le serveur et documenter la procédure de reprise.",
    },
    explanation:
      "Une sauvegarde non testée n'est pas une protection fiable : la récupération est une fonction de défense à part entière.",
  },
  {
    id: "s-outdated",
    chapter: 3,
    title: "Application obsolète exploitée",
    context:
      "Un attaquant exploite une faille connue depuis six mois dans une application de l'école. Le correctif existe mais n'a jamais été appliqué.",
    answer: {
      problem: "Une vulnérabilité logicielle connue a été exploitée pour entrer dans le système.",
      objective: "Intégrité et confidentialité ; disponibilité si le service est perturbé.",
      classification:
        "Menace : attaquant exploitant une faille. Vulnérabilité : logiciel non mis à jour.",
      risk: "Accès non autorisé aux données, modification possible d'informations, propagation vers d'autres systèmes.",
      protection:
        "Appliquer le correctif, mettre en place un processus de mises à jour régulières, réduire la surface d'attaque, surveiller les journaux et segmenter le réseau.",
    },
    explanation:
      "Le retard d'application d'un correctif est l'une des vulnérabilités les plus fréquentes : la fenêtre d'exposition reste ouverte aussi longtemps que le patch n'est pas installé.",
  },
  {
    id: "s-phishing",
    chapter: 2,
    title: "E-mail de phishing reçu par un étudiant",
    context:
      "Un étudiant reçoit un e-mail prétendant venir de l'école : « Votre accès sera supprimé, connectez-vous ici pour le conserver ». Le lien mène à un site copiant la page de connexion.",
    answer: {
      problem: "Tentative de vol d'identifiants par usurpation d'identité (ingénierie sociale).",
      objective: "Confidentialité des identifiants et authenticité de l'expéditeur.",
      classification:
        "Menace : phishing. Vulnérabilité : absence de sensibilisation et absence de MFA sur le compte.",
      risk: "Compte piraté, accès aux données personnelles, envoi d'autres e-mails frauduleux depuis le compte.",
      protection:
        "Ne pas cliquer, vérifier l'expéditeur et l'adresse du lien, signaler l'e-mail, changer le mot de passe si besoin, activer la MFA et former les étudiants à reconnaître ce type de message.",
    },
    explanation:
      "La MFA est la mesure la plus efficace ici : même si le mot de passe est saisi sur le faux site, l'attaquant ne peut pas se connecter sans le second facteur.",
  },
  {
    id: "s-partage",
    chapter: 2,
    title: "Partage d'informations confidentielles",
    context:
      "Un employé envoie par erreur un tableau contenant les données personnelles de plusieurs étudiants à un groupe de discussion ouvert à tous les clubs de l'école.",
    answer: {
      problem: "Des données personnelles ont été divulguées à des personnes non autorisées.",
      objective: "Confidentialité (et traçabilité pour identifier l'origine de l'envoi).",
      classification:
        "Menace : erreur humaine. Vulnérabilité : absence de contrôle des destinataires et de règle claire sur le partage.",
      risk: "Atteinte à la vie privée, exposition d'informations sensibles, conséquences juridiques et réputationnelles.",
      protection:
        "Retirer le message, prévenir la personne responsable des données, classer les données selon leur sensibilité, limiter les groupes de diffusion et former aux règles de partage.",
    },
    explanation:
      "La menace n'est pas toujours un pirate : l'erreur humaine est une menace courante, et les procédures sont une composante essentielle de la sécurité.",
  },
  {
    id: "s-permissions",
    chapter: 3,
    title: "Permissions excessives accordées",
    context:
      "Un administrateur donne à un étudiant helper les droits d'administrateur sur le serveur « pour simplifier son travail temporaire ». Le compte reste actif six mois plus tard.",
    answer: {
      problem: "Un compte dispose de privilèges bien supérieurs à ceux nécessaires à sa tâche.",
      objective: "Confidentialité, intégrité et traçabilité (via l'usage de comptes nominatifs).",
      classification:
        "Menace : abus de privilèges (volontaire ou accidentel). Vulnérabilité : attribution excessive de droits et absence de revue périodique.",
      risk: "Modification ou suppression de données, installation de logiciels, propagation d'une attaque avec des droits étendus.",
      protection:
        "Appliquer le principe des moindres privilèges, créer un compte temporaire limité, révoquer les droits à la fin de la tâche, tracer les actions et revoir régulièrement les comptes privilégiés.",
    },
    explanation:
      "Un compte trop puissant transforme une simple erreur en incident majeur : c'est pourquoi les comptes privilégiés doivent être limités, nommés et surveillés.",
  },
  {
    id: "s-ransomware",
    chapter: 3,
    title: "Fichiers chiffrés par un rançongiciel",
    context:
      "Au matin, tous les fichiers partagés de l'école portent une extension inconnue et une note réclame une rançon. Une sauvegarde récente, stockée hors du réseau principal, est disponible.",
    answer: {
      problem: "Les données sont chiffrées par un logiciel malveillant et le service est perturbé.",
      objective: "Intégrité, disponibilité et confidentialité si des données ont été exfiltrées.",
      classification:
        "Menace : rançongiciel. Vulnérabilité : probable phishing ou poste non à jour.",
      risk: "Perte de données, arrêt d'activité, coût de remédiation, fuite possible d'informations.",
      protection:
        "Isoler les machines infectées, couper les accès compromis, ne pas payer la rançon, restaurer depuis une sauvegarde saine testée, appliquer les correctifs et renforcer MFA et sensibilisation.",
    },
    explanation:
      "La sauvegarde hors ligne ici fait la différence : elle illustre la récupération et la défense en profondeur.",
  },
  {
    id: "s-wifi",
    chapter: 3,
    title: "Wi-Fi invité mal isolé",
    context:
      "Le Wi-Fi des visiteurs utilise le même réseau que l'administration, avec un mot de passe affiché dans le hall et jamais changé.",
    answer: {
      problem: "Le réseau invité n'est pas séparé des systèmes sensibles et son secret est public.",
      objective: "Confidentialité et intégrité des systèmes administratifs.",
      classification:
        "Menace : intrusion sur le réseau. Vulnérabilité : absence de segmentation et mot de passe connu de tous.",
      risk: "Un visiteur ou un attaquant peut scanner le réseau et atteindre des postes de l'administration.",
      protection:
        "Créer un réseau invité isolé (VLAN), chiffrer en WPA2/WPA3, changer régulièrement le mot de passe, appliquer le pare-feu entre zones et surveiller le trafic.",
    },
    explanation:
      "La segmentation limite le mouvement latéral : même si le réseau invité est compromis, les systèmes critiques restent inaccessibles.",
  },
];
