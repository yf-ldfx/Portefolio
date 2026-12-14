/*
================================================================
  data.js — LA SEULE CHOSE À MODIFIER POUR PERSONNALISER LE SITE
================================================================

  Ce fichier contient toutes tes données.
  Le reste du code lit ce fichier pour afficher le site.

  COMMENT AJOUTER UN PROJET :
    - Copie un bloc { id, nom, description, technologies }
    - Donne-lui un id unique (ex: "p5")
    - Liste les ids des compétences liées dans "competences"

  COMMENT AJOUTER UNE COMPÉTENCE :
    - Copie un bloc { id, code, nom, description }
    - Donne-lui un id unique (ex: "c7")
    - Liste les ids des projets liés dans "projets"
*/

var DATA = {

  /* ── Infos personnelles (page Qui suis-je) ─────────── */
  profil: {
    nom:      "Yoan",
    titre:    "Développeur",
    ville:    "Boucau, France",
    email:    "yoanfleury.ldfx@gmail.com",
    github:   "github.com/yoanf.btssiobayonne",
    linkedin: "linkedin.com/in/moi",
    statut:   "Disponible",
    bio:      "Passionné? par le développement depuis petit.",
    technologies: ["JavaScript", "Node.js", "Python", "Docker", "Git", "SQL"],

    /* ✏️ Chemin vers ton fichier CV PDF */
    cv_pdf: "mon-cv.pdf"
  },

  /* ── Projets ────────────────────────────────────────── */
  /*
    competences : liste des ids de compétences liées à ce projet
  */
  projets: [
    {
      id:           "p1",
      nom:          "To-Do-List MVC",
      description:  "Plateforme e-commerce complète avec paiements Stripe et dashboard admin.",
      technologies: ["PHP"],
      lien:         "https://github.com/MimiRigonne/ProjetMVC",
      competences:  ["c3", "c4","c5"]
    }/*,
    {
      id:           "p2",
      nom:          "ChatBot IA",
      description:  "Chatbot d'entreprise avec RAG sur base documentaire interne.",
      technologies: ["Python", "LangChain", "FastAPI"],
      lien:         "https://github.com/monpseudo/chatbot",
      competences:  ["c2", "c4", "c6"]
    },
    {
      id:           "p3",
      nom:          "Retro Game Engine",
      description:  "Moteur de jeu 2D pixel art en JavaScript pur avec éditeur de niveaux.",
      technologies: ["JavaScript", "Canvas API"],
      lien:         "",
      competences:  ["c3", "c5"]
    },
    {
      id:           "p4",
      nom:          "Dashboard Analytics",
      description:  "Visualisation de données temps réel avec WebSockets et graphiques interactifs.",
      technologies: ["Vue.js", "D3.js", "Django"],
      lien:         "https://github.com/monpseudo/dashboard",
      competences:  ["c1", "c2", "c5", "c6"]
    }*/
    /* ✏️ Ajoute tes projets ici en copiant le bloc ci-dessus */
  ],

  /* ── Compétences ────────────────────────────────────── */
  /*
    projets : liste des ids de projets qui mobilisent cette compétence
    niveau  : "debutant" | "intermediaire" | "avance" | "expert"
  */
  competences: [
    {
      id:          "c1",
      code:        "C1",
      nom:         "Gérer le patrimoine informatique",
      description: "Recenser et identifier les ressources numériques, les maintenir et assurer leur sécurité.",
      niveau:      "avance",
      projets:     ["p6"]
    },
    {
      id:          "c2",
      code:        "C2",
      nom:         "Répondre aux incidents",
      description: "Traiter les demandes et les incidents, diagnostiquer et résoudre les problèmes.",
      niveau:      "intermediaire",
      projets:     []
    },
    {
      id:          "c3",
      code:        "C3",
      nom:         "Développer la présence en ligne",
      description: "Participer à la valorisation de l'image de l'organisation sur Internet.",
      projets:     ["p1"]
    },
    {
      id:          "c4",
      code:        "C4",
      nom:         "Travailler en mode projet",
      description: "Planifier, organiser et contribuer à un projet informatique en équipe.",
      projets:     ["p1"]
    },
    {
      id:          "c5",
      code:        "C5",
      nom:         "Mettre à disposition un service",
      description: "Réaliser les tests et la mise en production d'un service informatique.",
      projets:     ["p1"]
    },
    {
      id:          "c6",
      code:        "C6",
      nom:         "Organiser son développement professionnel",
      description: "Mettre en place une veille technologique et développer ses compétences.",
      projets:     []
    }
    /* ✏️ Ajoute tes compétences ici */
  ]
};
