# Mon Portfolio

## Structure des fichiers

```
portfolio-site/
│
├── data.js          ← ✏️ LE SEUL FICHIER À MODIFIER pour personnaliser le site
│
├── index.html       ← Page "Qui suis-je"
├── cv.html          ← Page "Mon CV" (lien vers PDF)
├── portfolio.html   ← Page "Portfolio" (Projets ↔ Compétences)
├── veille.html      ← Page "Veille Techno" (agrégateur RSS)
│
├── style.css        ← Tout le CSS (couleurs, mise en page)
├── commun.js        ← Fonctions partagées (horloge, fermer fenêtre)
├── portfolio.js     ← Logique de la page Portfolio
├── veille.js        ← Logique de l'agrégateur RSS
│
├── mon-cv.pdf       ← ✏️ Ton fichier PDF (à ajouter toi-même)
└── README.md        ← Ce fichier
```

## Comment modifier le site

**Tu n'as à modifier qu'un seul fichier : `data.js`**

### Changer tes infos personnelles
Dans `data.js`, modifie le bloc `profil` :
```js
profil: {
  nom:   "Ton Prénom Nom",
  titre: "Ton Titre",
  ...
}
```

### Ajouter un projet
Dans `data.js`, copie-colle un bloc dans `projets` :
```js
{
  id:           "p5",              // identifiant unique
  nom:          "Nom du projet",
  description:  "Ce que fait le projet.",
  technologies: ["React", "Node.js"],
  lien:         "https://github.com/...",
  competences:  ["c1", "c3"]      // ids des compétences mobilisées
}
```

### Ajouter une compétence
Dans `data.js`, copie-colle un bloc dans `competences` :
```js
{
  id:          "c7",
  code:        "C7",
  nom:         "Nom de la compétence",
  description: "Description courte.",
  niveau:      "avance",           // debutant | intermediaire | avance | expert
  projets:     ["p1", "p2"]       // ids des projets qui mobilisent cette compétence
}
```

### Changer le CV PDF
1. Mets ton fichier PDF dans ce dossier
2. Dans `data.js`, change `cv_pdf: "mon-cv.pdf"` par le nom de ton fichier

---

## Hébergement sur GitHub Pages

1. Crée un dépôt GitHub (ex: `mon-portfolio`)
2. Upload tous les fichiers de ce dossier
3. Va dans **Settings → Pages → Source → main / root**
4. Ton site sera disponible sur `https://tonpseudo.github.io/mon-portfolio/`
