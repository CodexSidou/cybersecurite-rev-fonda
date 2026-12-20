import type { Chapter } from "./types";

export const chapters: Chapter[] = [
  {
    id: 1,
    number: "01",
    title: "Bases et environnement de la cybersécurité",
    shortTitle: "Bases et environnement",
    description:
      "Les définitions fondatrices, la triade CIA, les acteurs, les composantes et les domaines de la sécurité.",
    accent: "accent",
    summary: [
      "La sécurité vise à protéger des biens contre des menaces ; appliquée à l'information, elle devient la sécurité de l'information, puis la sécurité des systèmes d'information et enfin la cybersécurité dans l'environnement numérique.",
      "La triade CIA repose sur la confidentialité, l'intégrité et la disponibilité. L'authenticité et la non-répudiation la complètent.",
      "La sécurité implique six familles d'acteurs : organisations, utilisateurs, défenseurs, éditeurs et prestataires, autorités et attaquants.",
      "On mobilise trois composantes — personnes, processus, technologies — dans cinq domaines : physique, réseau, système, application et données.",
    ],
    sections: [
      {
        id: "definitions-generales",
        title: "1. Définitions générales",
        intro:
          "Quatre notions s'emboîtent comme des poupées russes : de la protection en général à la protection du monde numérique.",
        definitions: [
          {
            term: "Sécurité",
            text: "État dans lequel un bien, une personne ou un système est protégé contre des menaces, et absence de danger ou de risque inacceptable. La sécurité ne signifie pas « zéro risque » : elle vise un niveau de protection jugé acceptable.",
          },
          {
            term: "Sécurité de l'information",
            text: "Protection de l'information et des systèmes qui la traitent, afin de préserver leur confidentialité, leur intégrité et leur disponibilité. Elle concerne l'information sous toutes ses formes : papier, numérique ou orale.",
          },
          {
            term: "Sécurité des systèmes d'information (SSI)",
            text: "Ensemble de mesures techniques, organisationnelles et humaines destinées à protéger les systèmes d'information d'une organisation contre les menaces, afin d'assurer la continuité et la qualité de son fonctionnement.",
          },
          {
            term: "Cybersécurité",
            text: "Branche de la sécurité de l'information qui protège les systèmes, les réseaux, les applications et les données connectés au cyberespace contre les attaques, les accès non autorisés, les altérations et les interruptions.",
          },
        ],
        points: [
          "La SSI est plus large que la cybersécurité : elle couvre aussi le papier, les locaux et les procédures internes.",
          "La cybersécurité intervient lorsque l'information circule ou est traitée dans un environnement numérique connecté.",
          "Une mesure de sécurité est toujours relative à un bien à protéger et à une menace identifiée.",
        ],
        example:
          "Un dossier d'étudiant imprimé rangé dans une armoire verrouillée relève de la sécurité de l'information et de la SSI. Le même dossier stocké dans une base de données accessible depuis Internet relève en plus de la cybersécurité.",
      },
      {
        id: "triade-cia",
        title: "2. La triade CIA / CID",
        intro:
          "Trois propriétés fondamentales constituent le cœur de toute démarche de sécurité. On les appelle CIA (Confidentiality, Integrity, Availability) ou CID en français.",
        definitions: [
          {
            term: "Confidentialité",
            text: "L'information n'est accessible qu'aux personnes, processus ou systèmes autorisés. Une fuite de données, un mot de passe partagé ou un dossier mal protégé violent la confidentialité.",
          },
          {
            term: "Intégrité",
            text: "L'information est exacte, complète et n'a pas été modifiée de manière non autorisée, accidentelle ou intentionnelle. Une note modifiée dans un fichier sans traçabilité viole l'intégrité.",
          },
          {
            term: "Disponibilité",
            text: "L'information et les services sont accessibles aux utilisateurs autorisés au moment où ils en ont besoin. Une panne de serveur ou une attaque par déni de service viole la disponibilité.",
          },
        ],
        table: {
          headers: ["Propriété", "Question clé", "Violation typique", "Mesure possible"],
          rows: [
            [
              "Confidentialité",
              "Qui peut voir l'information ?",
              "Divulgation, fuite, espionnage",
              "Chiffrement, contrôle d'accès",
            ],
            [
              "Intégrité",
              "L'information est-elle fiable ?",
              "Modification, corruption, falsification",
              "Hachage, signature, sauvegarde",
            ],
            [
              "Disponibilité",
              "Le service est-il accessible ?",
              "Panne, saturation, suppression",
              "Redondance, sauvegarde, supervision",
            ],
          ],
        },
        example:
          "Un étudiant publie par erreur le lien d'un document contenant les notes de toute une promotion : confidentialité atteinte. Un autre modifie sa note directement dans la base : intégrité atteinte. Le serveur tombe en panne la veille du résultat : disponibilité atteinte.",
        attention:
          "Une même situation peut toucher plusieurs propriétés : une attaque qui chiffre des fichiers et rend le serveur indisponible viole à la fois l'intégrité, la confidentialité (si des données sont exfiltrées) et la disponibilité.",
      },
      {
        id: "proprietes-complementaires",
        title: "3. Propriétés complémentaires",
        intro:
          "L'authenticité et la non-répudiation complètent la triade sans se confondre avec elle.",
        definitions: [
          {
            term: "Authenticité",
            text: "Propriété qui garantit qu'une information, un document, un message ou une identité provient bien de la source annoncée. Elle répond à la question : « Qui a réellement envoyé ou créé ceci ? »",
          },
          {
            term: "Non-répudiation",
            text: "Propriété qui empêche un acteur de nier avoir réalisé une action ou envoyé un message. Elle apporte une preuve opposable, par exemple une signature numérique ou un journal d'activité fiable.",
          },
        ],
        points: [
          "Authenticité = je vérifie l'origine ; non-répudiation = je peux prouver l'origine et l'action, même devant un tiers.",
          "Un badge d'étudiant peut garantir l'authenticité de la personne. Une transaction signée numériquement apporte la non-répudiation.",
          "L'authenticité porte sur l'identité déclarée ; la non-répudiation porte sur la preuve de l'action.",
        ],
        attention:
          "Ne pas confondre authenticité et intégrité : un message peut être intègre (non modifié) mais envoyé par un imposteur. La signature numérique, elle, contribue aux deux.",
      },
      {
        id: "acteurs",
        title: "4. Les acteurs de la cybersécurité",
        intro:
          "La sécurité est une affaire d'hommes et d'organisations : chaque acteur a un rôle et des responsabilités distinctes.",
        definitions: [
          {
            term: "Organisations",
            text: "Entités (école, entreprise, administration) qui possèdent des biens informationnels et définissent la politique de sécurité, les budgets et les responsabilités.",
          },
          {
            term: "Utilisateurs",
            text: "Personnes qui utilisent les systèmes pour accomplir leur travail ou leurs études. Ils sont à la fois bénéficiaires de la sécurité et maillon faible potentiel (mot de passe faible, clic sur un lien frauduleux).",
          },
          {
            term: "Défenseurs",
            text: "Professionnels chargés de protéger le système : équipe SSI, administrateurs, analystes SOC, responsables de la sécurité. Ils mettent en œuvre les mesures et surveillent les incidents.",
          },
          {
            term: "Éditeurs de logiciels et prestataires de services",
            text: "Fournisseurs d'applications, de systèmes ou de services (cloud, hébergement). Ils doivent livrer des produits sûrs, publier des correctifs et être traçables dans la chaîne de confiance.",
          },
          {
            term: "Autorités",
            text: "Instances publiques ou réglementaires qui définissent les obligations légales, contrôlent leur application et peuvent intervenir en cas d'incident ou de fraude.",
          },
          {
            term: "Attaquants",
            text: "Acteurs malveillants qui cherchent à exploiter une faille pour nuire, voler, modifier, perturber ou obtenir un avantage. Leurs motivations varient : argent, espionnage, idéologie, vengeance ou défi.",
          },
        ],
        example:
          "Dans une école : la direction définit la politique, un étudiant utilise l'ENT, un administrateur configure les accès, l'éditeur de l'ENT fournit les mises à jour, une autorité impose la protection des données et un attaquant tente une campagne de phishing.",
      },
      {
        id: "composantes",
        title: "5. Les composantes de la sécurité",
        intro:
          "Une protection efficace combine toujours trois composantes complémentaires.",
        definitions: [
          {
            term: "Personnes",
            text: "Les utilisateurs, responsables et défenseurs. La sensibilisation, la formation et la clarté des règles déterminent souvent le niveau de sécurité réel.",
          },
          {
            term: "Processus",
            text: "Les règles, procédures et méthodes : politique de mots de passe, gestion des accès, procédure de signalement d'incident, plan de continuité.",
          },
          {
            term: "Technologies",
            text: "Les outils : pare-feu, chiffrement, antivirus, systèmes de détection, sauvegardes, authentification multifacteur.",
          },
        ],
        points: [
          "Acheter un outil sans former les utilisateurs ni écrire de procédure ne crée pas de sécurité durable.",
          "Le facteur humain est souvent le vecteur exploité : ingénierie sociale, phishing, erreur de configuration.",
        ],
        example:
          "Un anti-phishing (technologie) est utile, mais il faut aussi expliquer aux étudiants comment reconnaître un e-mail suspect (personnes) et définir qui prévenir en cas de clic (processus).",
      },
      {
        id: "domaines",
        title: "6. Les domaines de la sécurité",
        intro:
          "On découpe la sécurité en domaines pour mieux couvrir tous les points d'exposition.",
        definitions: [
          {
            term: "Sécurité physique",
            text: "Protection des locaux, du matériel et des accès matériels : serrures, badge, caméras, contrôle des visiteurs, protection contre le vol ou la destruction.",
          },
          {
            term: "Sécurité réseau",
            text: "Protection des communications et des infrastructures réseau : segmentation, pare-feu, chiffrement des échanges, surveillance du trafic.",
          },
          {
            term: "Sécurité système",
            text: "Protection des systèmes d'exploitation et des serveurs : durcissement des configurations, mises à jour, contrôle des privilèges, journalisation.",
          },
          {
            term: "Sécurité applicative",
            text: "Protection des applications et de leur code : validation des entrées, correction des vulnérabilités, tests, gestion des droits dans l'application.",
          },
          {
            term: "Sécurité des données",
            text: "Protection des informations elles-mêmes, quel que soit leur emplacement : classification, chiffrement, sauvegardes, contrôle d'accès, suppression sécurisée.",
          },
        ],
        table: {
          headers: ["Domaine", "Ce que l'on protège", "Exemple de mesure"],
          rows: [
            ["Physique", "Locaux, matériel", "Accès par badge à la salle serveur"],
            ["Réseau", "Communications", "Pare-feu et Wi-Fi chiffré"],
            ["Système", "Serveurs, postes", "Mises à jour et comptes limités"],
            ["Applicatif", "Applications", "Correction d'une faille dans l'ENT"],
            ["Données", "Informations", "Chiffrement et sauvegarde des notes"],
          ],
        },
        example:
          "Un attaquant entre dans l'école avec un badge emprunté (physique), se connecte au Wi-Fi (réseau), exploite un serveur non mis à jour (système), accède à l'application de notes (applicatif) et exfiltre la base de données (données).",
      },
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Enjeux et contexte de la cybersécurité",
    shortTitle: "Enjeux et contexte",
    description:
      "Comprendre le monde numérique, ses dépendances, les enjeux et le vocabulaire du risque.",
    accent: "blue",
    summary: [
      "La transformation numérique crée de la valeur mais augmente la surface d'exposition : données, services, cloud et objets connectés.",
      "La dépendance et l'interdépendance numériques font qu'un incident local peut se propager à toute une organisation.",
      "Les enjeux sont la protection des données, la continuité d'activité, le coût financier, la confiance et les conséquences des incidents.",
      "Ressource, menace, vulnérabilité, risque, incident, impact et vraisemblance sont des notions distinctes à ne pas confondre.",
      "La gestion des risques suit cinq étapes : identifier, analyser et évaluer, traiter, surveiller, réévaluer.",
    ],
    sections: [
      {
        id: "environnement-numerique",
        title: "1. L'environnement numérique",
        intro:
          "L'environnement numérique désigne l'ensemble des systèmes, réseaux, services et données qui fonctionnent sous forme numérique et sont interconnectés.",
        points: [
          "Il comprend les postes de travail, les serveurs, les réseaux, Internet, les applications, les bases de données et les objets connectés.",
          "Les échanges sont rapides, distants et souvent invisibles : une action peut avoir un effet immédiat à l'autre bout du monde.",
          "Les données circulent entre plusieurs acteurs, ce qui élargit la surface d'attaque et rend la traçabilité indispensable.",
        ],
        example:
          "Un étudiant se connecte depuis son téléphone à l'ENT hébergé chez un prestataire : l'environnement numérique combine son appareil, le réseau Wi-Fi, Internet, le service cloud et la base de données de l'école.",
      },
      {
        id: "transformation-numerique",
        title: "2. La transformation numérique",
        intro:
          "La transformation numérique est l'évolution des organisations qui adoptent le numérique pour modifier leurs processus, leurs services et leurs modes de fonctionnement.",
        points: [
          "Elle dématérialise les supports (dossiers papier → base de données), automatise les tâches et rend les services accessibles en ligne.",
          "Elle apporte gain de temps, accessibilité et centralisation des informations.",
          "Elle crée de nouvelles dépendances : disponibilité du réseau, fiabilité des prestataires, protection des données concentrées.",
        ],
        attention:
          "Numériser sans sécuriser revient à déplacer le risque : un dossier papier perdu est limité, une base de données exposée peut concerner des milliers de personnes simultanément.",
        example:
          "Une école passe d'un registre papier des notes à un ENT en ligne : les enseignants gagnent du temps, mais l'école doit maintenant gérer les accès, la sauvegarde et la disponibilité du service.",
      },
      {
        id: "donnees-services",
        title: "3. Données et services numériques",
        intro:
          "Les données sont des informations enregistrées sous forme numérique ; les services numériques sont les fonctions offertes par les systèmes pour les consulter, les traiter ou les échanger.",
        definitions: [
          {
            term: "Donnée",
            text: "Élément d'information stocké et traité par un système : texte, note, image, identifiant, journal d'activité. Sa valeur dépend de son exactitude et de sa confidentialité.",
          },
          {
            term: "Service numérique",
            text: "Fonction accessible via le numérique : messagerie, espace étudiant, paiement en ligne, stockage de fichiers. Sa valeur dépend de sa disponibilité et de sa fiabilité.",
          },
        ],
        points: [
          "Les données ont une valeur : elles doivent être classées selon leur sensibilité.",
          "Un service interrompu peut empêcher tout travail, même si les données sont intactes.",
        ],
        example:
          "La base de notes est une donnée sensible ; l'application qui permet de la consulter est un service dont la disponibilité est critique en période d'examen.",
      },
      {
        id: "cloud",
        title: "4. Le cloud computing",
        intro:
          "Le cloud computing est un modèle où des ressources informatiques (stockage, calcul, applications) sont fournies à la demande via un réseau, généralement Internet, par un prestataire.",
        points: [
          "Les ressources sont mutualisées, évolutives et facturées à l'usage.",
          "Le client ne maîtrise pas forcément l'infrastructure physique : la responsabilité est partagée avec le prestataire.",
          "Les risques portent sur la configuration des accès, l'exposition des données, la dépendance au prestataire et la localisation des données.",
        ],
        attention:
          "Déplacer des données dans le cloud ne les rend pas automatiquement sûres : un partage public mal configuré reste une fuite de confidentialité.",
        example:
          "Une école stocke ses sauvegardes chez un hébergeur : elle doit vérifier les droits d'accès, le chiffrement, la localisation des données et la procédure de restauration.",
      },
      {
        id: "iot",
        title: "5. L'Internet des objets (IoT)",
        intro:
          "L'Internet des objets désigne des objets physiques connectés à un réseau, capables de collecter, échanger ou recevoir des données.",
        points: [
          "Exemples : caméras, capteurs, badges, imprimantes, objets domestiques, équipements industriels.",
          "Ces objets sont souvent limités en puissance et reçoivent peu de mises à jour : ils deviennent des points d'entrée attractifs.",
          "Ils collectent des données parfois personnelles et doivent être intégrés à la politique de sécurité.",
        ],
        example:
          "Une caméra connectée dans un couloir avec un mot de passe par défaut peut servir de point d'entrée au réseau de l'école et permettre de regarder les flux vidéo.",
      },
      {
        id: "dependance",
        title: "6. Dépendance et interdépendance numériques",
        intro:
          "Une organisation dépend de ses systèmes numériques ; ces systèmes dépendent les uns des autres et de prestataires externes.",
        points: [
          "La dépendance : l'activité s'arrête si le système ou le service indisponible est critique.",
          "L'interdépendance : une panne chez un prestataire ou dans un système amont se propage à tous les services qui en dépendent.",
          "Cette propagation explique l'importance de la continuité d'activité, des sauvegardes et de la cartographie des services.",
        ],
        example:
          "Si le service d'authentification central tombe, les étudiants ne peuvent plus accéder à l'ENT, ni à la messagerie, ni au dépôt de devoirs : un seul incident bloque plusieurs services.",
      },
      {
        id: "enjeux",
        title: "7. Les enjeux de la cybersécurité",
        intro:
          "Les enjeux expliquent pourquoi la sécurité est une priorité : ce qui est perdu ou menacé lorsqu'un incident survient.",
        definitions: [
          {
            term: "Protection des données",
            text: "Préserver la confidentialité, l'intégrité et la disponibilité des données personnelles ou sensibles. Une fuite peut porter atteinte aux personnes concernées.",
          },
          {
            term: "Continuité d'activité",
            text: "Capacité de l'organisation à continuer à fonctionner ou à rétablir rapidement ses services après un incident.",
          },
          {
            term: "Coûts financiers",
            text: "Dépenses liées à l'incident : remédiation, interruption d'activité, rançon éventuelle, notification, amendes, atteinte à la réputation.",
          },
          {
            term: "Confiance",
            text: "La confiance des étudiants, des enseignants et des partenaires repose sur la fiabilité des services et la bonne gestion des données.",
          },
          {
            term: "Conséquences d'un incident",
            text: "Elles peuvent être techniques, financières, juridiques, réputationnelles et humaines (stress, perte de temps, exposition de données privées).",
          },
        ],
        example:
          "Une fuite des notes d'examen entraîne une atteinte à la confidentialité, une perte de confiance, des investigations coûteuses et peut-être des sanctions.",
      },
      {
        id: "terminologie-risque",
        title: "8. Vocabulaire essentiel : menace, vulnérabilité, risque, incident",
        intro:
          "Ces mots se ressemblent mais désignent des réalités différentes. Les distinguer est indispensable pour analyser une situation.",
        definitions: [
          {
            term: "Ressource (ou actif)",
            text: "Ce qui a de la valeur pour l'organisation et doit être protégé : données, serveur, application, réputation, personnel.",
          },
          {
            term: "Menace",
            text: "Événement ou acteur potentiellement nuisible qui peut exploiter une faiblesse : pirate, phishing, malware, erreur humaine, panne, catastrophe naturelle.",
          },
          {
            term: "Vulnérabilité",
            text: "Faiblesse d'un système, d'une procédure ou d'une organisation qui peut être exploitée par une menace : logiciel non mis à jour, mot de passe faible, absence de formation.",
          },
          {
            term: "Risque",
            text: "Combinaison de la vraisemblance d'une menace exploitant une vulnérabilité et de son impact potentiel sur une ressource. Le risque est une possibilité, pas encore un événement réalisé.",
          },
          {
            term: "Incident",
            text: "Événement réel qui a eu lieu et qui compromet la confidentialité, l'intégrité ou la disponibilité d'une ressource. C'est un risque devenu réalité.",
          },
          {
            term: "Impact",
            text: "Conséquence mesurée ou estimée d'un incident sur l'organisation : perte de données, arrêt de service, coût, atteinte d'image.",
          },
          {
            term: "Vraisemblance (ou probabilité)",
            text: "Chance qu'une menace exploite effectivement une vulnérabilité dans un laps de temps donné. Elle contribue au niveau de risque avec l'impact.",
          },
        ],
        table: {
          headers: ["Notion", "Nature", "Question associée"],
          rows: [
            ["Ressource", "Ce qui est protégé", "Qu'avons-nous à perdre ?"],
            ["Menace", "Ce qui peut nuire", "Qui ou quoi peut attaquer ?"],
            ["Vulnérabilité", "Faiblesse exploitée", "Quelle faille existe ?"],
            ["Risque", "Possibilité future", "Que pourrait-il se passer ?"],
            ["Incident", "Événement réel", "Que s'est-il passé ?"],
            ["Impact", "Conséquence", "Quel dégât a été causé ?"],
          ],
        },
        attention:
          "Une menace seule n'est pas un risque : sans vulnérabilité, elle ne peut pas se concrétiser. Un risque n'est pas un incident : tant que rien ne s'est produit, c'est une anticipation.",
        example:
          "Le phishing (menace) vise les étudiants. Un étudiant non sensibilisé qui clique sur un lien (vulnérabilité humaine) crée un risque de vol d'identifiants. Si un compte est réellement piraté, c'est un incident, avec pour impact l'accès à ses données.",
      },
      {
        id: "gestion-risques",
        title: "9. Le processus de gestion des risques",
        intro:
          "La gestion des risques est un cycle continu en cinq étapes, qui transforme l'analyse en décisions de protection.",
        definitions: [
          {
            term: "1. Identifier",
            text: "Recenser les ressources, les menaces et les vulnérabilités. Cartographier ce qui existe et ce qui peut être attaqué.",
          },
          {
            term: "2. Analyser et évaluer",
            text: "Estimer la vraisemblance et l'impact pour classer les risques par priorité (faible, moyen, élevé).",
          },
          {
            term: "3. Traiter",
            text: "Décider de la réponse : réduire le risque (mesures de sécurité), l'éviter (supprimer l'activité risquée), le transférer (assurance, prestataire) ou l'accepter si le niveau est jugé tolérable.",
          },
          {
            term: "4. Surveiller",
            text: "Observer l'évolution des menaces, l'efficacité des mesures et les nouveaux événements grâce à la supervision et aux journaux.",
          },
          {
            term: "5. Réévaluer",
            text: "Revoir régulièrement l'analyse, car le contexte change : nouvelles applications, nouvelles attaques, nouvel incident.",
          },
        ],
        example:
          "Une école identifie la base de notes comme ressource, identifie le phishing comme menace et l'absence de MFA comme vulnérabilité. Elle évalue le risque élevé, le traite en déployant la MFA et une formation, surveille les tentatives de connexion et réévalue chaque trimestre.",
      },
      {
        id: "distinctions-pratiques",
        title: "10. Scénarios pour distinguer les notions",
        intro:
          "Entraînez-vous à situer correctement chaque notion dans une situation concrète.",
        points: [
          "« Le serveur n'est pas mis à jour » → vulnérabilité. « Un pirate tente d'exploiter cette faille » → menace.",
          "« Il pourrait voler les notes » → risque. « Les notes ont été volées hier » → incident, avec un impact.",
          "« Le serveur a cessé de répondre pendant une heure » → incident affectant la disponibilité, impact = perturbation des cours.",
          "« Un étudiant a partagé son mot de passe » → vulnérabilité humaine et violation de confidentialité si un tiers accède aux données.",
        ],
        example:
          "Dans le scénario du phishing : menace = e-mail frauduleux ; vulnérabilité = absence de formation et de MFA ; risque = compromission d'un compte ; incident = connexion frauduleuse constatée ; impact = accès aux données personnelles.",
      },
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Objectifs et stratégies de protection en cybersécurité",
    shortTitle: "Objectifs et stratégies",
    description:
      "Transformer l'analyse du risque en stratégie : objectifs, fonctions de défense, IDS/IPS et bonnes pratiques.",
    accent: "purple",
    summary: [
      "La stratégie de protection découle de l'analyse des risques : on choisit des mesures adaptées aux biens les plus critiques.",
      "Cinq objectifs guident l'action : confidentialité, intégrité, disponibilité, authenticité et traçabilité.",
      "Quatre fonctions structurent la défense : prévention, détection, réponse et récupération.",
      "IDS = détection et alerte ; IPS = détection et blocage automatique.",
      "La protection combine réduction de la surface d'attaque, mises à jour, pare-feu, segmentation, gestion des identités, protection des données, défense en profondeur et amélioration continue.",
    ],
    sections: [
      {
        id: "analyse-vers-strategie",
        title: "1. De l'analyse de risque à la stratégie de protection",
        intro:
          "On ne protège pas tout de la même manière : la stratégie découle des risques identifiés et des ressources disponibles.",
        points: [
          "Étape 1 : classer les ressources par importance (notes, identifiants, service d'inscription...).",
          "Étape 2 : identifier les risques les plus vraisemblables et les plus impactants.",
          "Étape 3 : choisir des mesures proportionnées : réduire, éviter, transférer ou accepter.",
          "Étape 4 : répartir les responsabilités, documenter les règles et vérifier leur application.",
        ],
        example:
          "Si le risque principal est la fuite de notes, la priorité sera le contrôle d'accès et le chiffrement. Si le risque principal est l'indisponibilité de l'ENT, la priorité sera la redondance et les sauvegardes testées.",
      },
      {
        id: "objectifs-securite",
        title: "2. Les cinq objectifs de sécurité",
        intro:
          "Les trois objectifs historiques (CIA) sont complétés par l'authenticité et la traçabilité.",
        definitions: [
          {
            term: "Confidentialité",
            text: "Empêcher la divulgation d'informations à des personnes non autorisées.",
          },
          {
            term: "Intégrité",
            text: "Garantir que les données n'ont pas été modifiées de façon non autorisée.",
          },
          {
            term: "Disponibilité",
            text: "Maintenir l'accès aux services et aux données pour les utilisateurs autorisés.",
          },
          {
            term: "Authenticité",
            text: "Vérifier l'identité de l'émetteur ou de l'utilisateur : prouver que la personne ou le message est bien celui annoncé.",
          },
          {
            term: "Traçabilité",
            text: "Conserver une preuve des actions réalisées (journaux, historique) afin de pouvoir reconstituer les événements et responsabiliser les acteurs.",
          },
        ],
        attention:
          "La traçabilité n'est pas la non-répudiation : la traçabilité enregistre les actions, la non-répudiation rend l'action impossible à nier de façon opposable.",
        example:
          "Un journal des connexions trace qui s'est connecté et quand ; une signature numérique sur un document apporte simultanément authenticité, intégrité et non-répudiation.",
      },
      {
        id: "fonctions-defense",
        title: "3. Les quatre fonctions de défense",
        intro:
          "Une stratégie complète agit avant, pendant et après l'attaque.",
        definitions: [
          {
            term: "Prévention",
            text: "Empêcher l'attaque : mises à jour, mots de passe robustes, MFA, formation, pare-feu, contrôle d'accès.",
          },
          {
            term: "Détection",
            text: "Repérer rapidement une anomalie ou une attaque : journaux, supervision, IDS, alertes de connexion suspecte.",
          },
          {
            term: "Réponse",
            text: "Traiter l'incident : isoler une machine, révoquer un compte, analyser l'ampleur, informer les personnes concernées.",
          },
          {
            term: "Récupération",
            text: "Restaurer le fonctionnement normal : restaurer les sauvegardes, appliquer les correctifs, tirer les leçons et améliorer les mesures.",
          },
        ],
        table: {
          headers: ["Fonction", "Moment", "Action typique"],
          rows: [
            ["Prévention", "Avant l'attaque", "Mettre à jour, sensibiliser"],
            ["Détection", "Pendant l'attaque", "Alerter sur une anomalie"],
            ["Réponse", "Pendant / après", "Isoler, révoquer, analyser"],
            ["Récupération", "Après", "Restaurer, corriger, apprendre"],
          ],
        },
        example:
          "Phishing reçu : prévention = formation et filtre anti-spam ; détection = signalement de l'e-mail ; réponse = changement du mot de passe et révocation des sessions ; récupération = restauration des fichiers chiffrés et retour d'expérience.",
      },
      {
        id: "ids-ips",
        title: "4. IDS et IPS",
        intro:
          "Deux outils complémentaires surveillent le trafic, mais leur réaction est différente.",
        definitions: [
          {
            term: "IDS (Intrusion Detection System)",
            text: "Système de détection d'intrusion : analyse le trafic ou les événements, repère les comportements suspects et génère une alerte. Il observe et prévient, sans bloquer automatiquement.",
          },
          {
            term: "IPS (Intrusion Prevention System)",
            text: "Système de prévention d'intrusion : détecte également les anomalies mais bloque automatiquement le trafic ou l'action suspecte, selon des règles définies.",
          },
        ],
        table: {
          headers: ["Critère", "IDS", "IPS"],
          rows: [
            ["Rôle", "Détecter et alerter", "Détecter et bloquer"],
            ["Action", "Journalise, prévient l'équipe", "Rejette le paquet, coupe la session"],
            ["Position", "Souvent en parallèle du trafic", "Sur le chemin du trafic"],
            ["Risque", "Faux positifs à trier", "Blocage abusif si mal configuré"],
          ],
        },
        example:
          "Un IDS alerte sur de nombreuses tentatives de connexion échouées : l'analyste décide ensuite. Un IPS bloque automatiquement l'adresse IP après cinq échecs : la protection est immédiate, mais une mauvaise règle peut bloquer un étudiant légitime.",
        attention:
          "IDS = « je vois et je préviens », IPS = « je vois et j'empêche ». L'IPS inclut la détection, il ne la remplace pas.",
      },
      {
        id: "proteger-systemes",
        title: "5. Protéger les systèmes et les communications",
        intro:
          "Réduire l'exposition et maintenir les systèmes à jour constituent la première ligne de défense.",
        definitions: [
          {
            term: "Surface d'attaque",
            text: "Ensemble des points par lesquels un attaquant peut interagir avec un système : ports ouverts, services exposés, comptes, formulaires, interfaces. Plus elle est grande, plus il y a d'occasions d'attaque.",
          },
          {
            term: "Mise à jour",
            text: "Installation d'une version nouvelle d'un logiciel ou d'un système, apportant des corrections, des améliorations ou de nouvelles fonctions.",
          },
          {
            term: "Correctif (patch)",
            text: "Modification ciblée qui corrige une vulnérabilité connue. Appliquer rapidement les correctifs de sécurité réduit la fenêtre d'exposition.",
          },
          {
            term: "Pare-feu (firewall)",
            text: "Dispositif qui filtre les communications selon des règles définies, afin d'autoriser le trafic légitime et de bloquer le trafic indésirable.",
          },
          {
            term: "Segmentation réseau",
            text: "Découpage du réseau en zones distinctes pour limiter la propagation d'une attaque et contrôler les flux entre zones.",
          },
        ],
        points: [
          "Postes de travail : verrouillage automatique, antivirus, mises à jour, comptes sans droits administrateurs au quotidien.",
          "Serveurs : durcissement de la configuration, uniquement les services nécessaires, journaux centralisés, sauvegardes testées.",
          "Wi-Fi : chiffrement WPA2/WPA3, mot de passe robuste, réseau séparé pour les invités, pas de partage avec le réseau administratif.",
          "IoT : changer les identifiants par défaut, désactiver les fonctions inutiles, isoler les objets sur un réseau dédié, suivre les mises à jour.",
          "Réseau : pare-feu, segmentation, supervision du trafic et chiffrement des échanges sensibles.",
        ],
        example:
          "Placer les caméras de l'école sur un réseau IoT séparé de celui des notes empêche un attaquant qui compromet une caméra d'accéder directement à la base de données.",
      },
      {
        id: "identites-acces",
        title: "6. Gestion des identités et des accès",
        intro:
          "Contrôler qui est qui et ce que chacun peut faire est au cœur de la protection.",
        definitions: [
          {
            term: "Identification",
            text: "Déclaration d'une identité : l'utilisateur indique qui il est, par exemple avec un nom d'utilisateur ou une carte.",
          },
          {
            term: "Authentification",
            text: "Vérification de cette identité à l'aide d'une preuve : mot de passe, code à usage unique, biométrie, certificat.",
          },
          {
            term: "Autorisation",
            text: "Détermination des droits accordés à une identité authentifiée : lire tel dossier, modifier telle note, administrer tel serveur.",
          },
          {
            term: "Authentification multifacteur (MFA)",
            text: "Combinaison d'au moins deux facteurs différents : quelque chose que l'on sait (mot de passe), que l'on possède (téléphone, clé) ou que l'on est (biométrie).",
          },
          {
            term: "Moindres privilèges",
            text: "Principe qui accorde à chaque utilisateur ou processus uniquement les droits nécessaires à sa tâche, et rien de plus.",
          },
          {
            term: "Compte privilégié",
            text: "Compte disposant de droits étendus (administrateur, root). En raison de son impact potentiel, il doit être limité, tracé et protégé plus strictement.",
          },
        ],
        points: [
          "Ordre logique : identification → authentification → autorisation.",
          "Un mot de passe robuste est long, unique par service et idéalement géré par un gestionnaire de mots de passe.",
          "La MFA réduit fortement le risque de compromission même si le mot de passe est volé.",
          "Les comptes administrateurs ne doivent pas être utilisés pour la navigation ou les tâches courantes.",
        ],
        example:
          "Un enseignant saisit son identifiant (identification), valide son mot de passe et un code reçu sur son téléphone (authentification MFA), puis accède uniquement aux notes de ses classes (autorisation et moindres privilèges).",
        attention:
          "Un administrateur qui utilise son compte privilégié pour ouvrir une pièce jointe suspecte expose tout le système : c'est pourquoi on limite et on trace ces comptes.",
      },
      {
        id: "protection-donnees",
        title: "7. Protéger les données",
        intro:
          "Les données se protègent à chaque étape de leur vie : création, stockage, échange, conservation et suppression.",
        definitions: [
          {
            term: "Classification des données",
            text: "Attribution d'un niveau de sensibilité (public, interne, confidentiel, secret) afin d'appliquer des mesures adaptées.",
          },
          {
            term: "Chiffrement",
            text: "Transformation réversible des données en une information illisible pour toute personne ne disposant pas de la clé. Il protège la confidentialité, que ce soit au stockage ou pendant le transport.",
          },
          {
            term: "Hachage",
            text: "Fonction qui produit une empreinte de taille fixe à partir de données. C'est irréversible : on ne retrouve pas les données à partir de l'empreinte. Il sert à vérifier l'intégrité ou à stocker des mots de passe.",
          },
          {
            term: "Signature numérique",
            text: "Mécanisme cryptographique qui prouve l'origine d'un document et garantit qu'il n'a pas été modifié. Elle apporte authenticité, intégrité et non-répudiation.",
          },
          {
            term: "Sauvegarde",
            text: "Copie des données conservée séparément pour permettre la restauration après une perte, une erreur ou une attaque. Elle doit être testée régulièrement.",
          },
          {
            term: "Redondance",
            text: "Duplication de composants ou de services pour maintenir la disponibilité si l'un d'eux tombe en panne.",
          },
          {
            term: "Archivage",
            text: "Conservation durable des données selon des règles de durée et d'accès, souvent à des fins légales ou historiques.",
          },
          {
            term: "Suppression sécurisée",
            text: "Destruction des données de manière à ce qu'elles ne puissent pas être récupérées, y compris sur les sauvegardes et les appareils de stockage.",
          },
        ],
        table: {
          headers: ["Mécanisme", "Réversible ?", "Objectif principal"],
          rows: [
            ["Chiffrement", "Oui, avec la clé", "Confidentialité"],
            ["Hachage", "Non", "Intégrité, vérification"],
            ["Signature numérique", "Non (preuve)", "Authenticité, non-répudiation"],
            ["Sauvegarde", "Oui (restitution)", "Disponibilité, récupération"],
          ],
        },
        attention:
          "Chiffrement et hachage ne sont pas interchangeables : on déchiffre avec une clé, on ne « dé-hache » pas. Un mot de passe doit être haché avec un sel, pas chiffré.",
        example:
          "Une base de mots de passe stocke des empreintes hachées et salées. Les notes sont chiffrées au repos et transférées via une connexion chiffrée. Une sauvegarde quotidienne, conservée hors du système principal, permet de restaurer après un chiffrement malveillant.",
      },
      {
        id: "defense-profondeur",
        title: "8. La défense en profondeur",
        intro:
          "La défense en profondeur consiste à empêcher qu'un unique échec de sécurité compromette tout le système.",
        points: [
          "Empiler plusieurs couches complémentaires : formation, contrôle d'accès, MFA, pare-feu, segmentation, chiffrement, journalisation, sauvegarde.",
          "Chaque couche ralentit ou arrête l'attaque ; si l'une cède, les autres restent actives.",
          "Cela réduit la surface d'attaque et augmente les chances de détection et de récupération.",
        ],
        example:
          "Un étudiant clique sur un lien phishing : le filtre anti-spam a échoué, mais le navigateur bloque le site, la MFA empêche la connexion avec le mot de passe volé, le journal alerte sur la tentative et la sauvegarde protège les données.",
      },
      {
        id: "politiques",
        title: "9. Les politiques de sécurité",
        intro:
          "Une politique de sécurité traduit la stratégie en règles écrites, applicables et connues de tous.",
        points: [
          "Elle définit les responsabilités, les règles d'accès, la gestion des mots de passe, le signalement des incidents et les sanctions.",
          "Elle doit être approuvée par la direction, communiquée aux utilisateurs et mise à jour régulièrement.",
          "Une règle non expliquée ou impossible à appliquer sera contournée : la formation est indispensable.",
        ],
        example:
          "Une politique peut interdire le partage de comptes, imposer la MFA pour les enseignants et définir la procédure à suivre en cas de réception d'un e-mail suspect.",
      },
      {
        id: "amelioration-continue",
        title: "10. Amélioration continue et vérification",
        intro:
          "La sécurité n'est jamais terminée : les menaces évoluent, les systèmes changent et les mesures doivent être vérifiées.",
        points: [
          "Surveiller les journaux et les alertes, analyser les incidents et les quasi-incidents.",
          "Tester régulièrement les sauvegardes, les droits d'accès et la configuration des outils.",
          "Mettre à jour les politiques et la cartographie des risques après chaque changement important.",
          "Organiser des exercices (phishing simulé, restauration de sauvegarde, retour d'expérience) pour progresser.",
        ],
        example:
          "Après un incident, une école constate qu'un compte inutilisé avait encore des droits d'administrateur : elle supprime le compte, ajoute un contrôle trimestriel des privilèges et documente la nouvelle procédure.",
      },
    ],
  },
];

export const chapterById = (id: number) =>
  chapters.find((chapter) => chapter.id === id) ?? chapters[0];

export const totalLessons = chapters.reduce(
  (sum, chapter) => sum + chapter.sections.length,
  0,
);
