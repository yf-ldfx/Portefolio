/*
================================================================
  portfolio.js — Logique de la page Portfolio
  Gère la visualisation Projets ↔ Compétences
================================================================
*/

/* Identifiant de l'item actuellement sélectionné, null si aucun */
var selectionActuelle = null;
/* Type de la sélection : "projet" ou "competence" */
var typeSelection = null;

/* ── Initialisation au chargement de la page ─────────────── */
document.addEventListener('DOMContentLoaded', function() {

  /* Remplit le sous-titre avec le nom depuis data.js */
  document.getElementById('sous-titre').textContent =
    '▶ ' + DATA.profil.nom + ' ◀';

  /* Construit les deux listes */
  construireProjets();
  construireCompetences();
});


/* ── Construction de la liste Projets ───────────────────── */
function construireProjets() {
  var conteneur = document.getElementById('liste-projets');
  var html = '';

  DATA.projets.forEach(function(projet, index) {
    /* Numéro affiché : P1, P2… */
    var code = 'P' + (index + 1);

    html += '<div class="item" id="item-' + projet.id + '" '
          + 'onclick="selectionner(\'projet\', \'' + projet.id + '\')">'
          + '<span class="item-code">' + code + '</span>'
          + '<span class="item-nom">' + projet.nom + '</span>'
          + '</div>';
  });

  conteneur.innerHTML = html;
}


/* ── Construction de la liste Compétences ───────────────── */
function construireCompetences() {
  var conteneur = document.getElementById('liste-competences');
  var html = '';

  DATA.competences.forEach(function(comp) {
    html += '<div class="item" id="item-' + comp.id + '" '
          + 'onclick="selectionner(\'competence\', \'' + comp.id + '\')">'
          + '<span class="item-code">' + comp.code + '</span>'
          + '<span class="item-nom">' + comp.nom + '</span>'
          + '</div>';
  });

  conteneur.innerHTML = html;
}


/* ── Gestion de la sélection ────────────────────────────── */
/*
  Quand on clique sur un item :
  1. On récupère ses ids liés
  2. On colore en bleu l'item sélectionné
  3. On colore en jaune les items liés
  4. On grise les non-liés
  5. On affiche les détails en bas
*/
function selectionner(type, id) {

  /* Si on reclique sur le même, on désélectionne */
  if (selectionActuelle === id) {
    toutReinitialiser();
    return;
  }

  selectionActuelle = id;
  typeSelection = type;

  /* Récupère les ids liés selon le type */
  var idsLies = [];
  if (type === 'projet') {
    var projet = DATA.projets.find(function(p) { return p.id === id; });
    idsLies = projet ? projet.competences : [];
  } else {
    var comp = DATA.competences.find(function(c) { return c.id === id; });
    idsLies = comp ? comp.projets : [];
  }

  /* Met à jour les classes CSS de tous les items */
  var tousItems = document.querySelectorAll('.item');
  tousItems.forEach(function(el) {
    var itemId = el.id.replace('item-', '');

    /* Retire les anciennes classes */
    el.classList.remove('selectionne', 'lie', 'non-lie');

    if (itemId === id) {
      /* L'item cliqué */
      el.classList.add('selectionne');
    } else if (idsLies.indexOf(itemId) !== -1) {
      /* Un item lié */
      el.classList.add('lie');
    } else {
      /* Un item non lié */
      el.classList.add('non-lie');
    }
  });

  /* Affiche le détail */
  afficherDetail(type, id, idsLies);
}


/* ── Réinitialise toutes les couleurs ───────────────────── */
function toutReinitialiser() {
  selectionActuelle = null;
  typeSelection = null;

  document.querySelectorAll('.item').forEach(function(el) {
    el.classList.remove('selectionne', 'lie', 'non-lie');
  });

  document.getElementById('detail-zone').innerHTML =
    '<p style="color:#888; font-style:italic;">'
    + 'Sélectionne un projet ou une compétence pour voir ses détails ici.'
    + '</p>';
}


/* ── Affiche la zone de détail ──────────────────────────── */
function afficherDetail(type, id, idsLies) {
  var zone = document.getElementById('detail-zone');
  var html = '';

  if (type === 'projet') {
    var projet = DATA.projets.find(function(p) { return p.id === id; });
    if (!projet) return;

    html += '<p><strong>' + projet.nom + '</strong></p>';
    html += '<p>' + projet.description + '</p>';

    /* Technologies */
    if (projet.technologies && projet.technologies.length) {
      html += '<div class="tags" style="margin-top:6px;">';
      html += projet.technologies.map(function(t) {
        return '<span class="tag">' + t + '</span>';
      }).join('');
      html += '</div>';
    }

    /* Compétences mobilisées */
    if (idsLies.length) {
      html += '<p style="margin-top:8px;"><strong>Compétences mobilisées :</strong></p>';
      idsLies.forEach(function(cid) {
        var c = DATA.competences.find(function(x) { return x.id === cid; });
        if (c) html += '<p style="margin-left:10px;">→ ' + c.code + ' : ' + c.nom + '</p>';
      });
    }

    /* Lien GitHub */
    if (projet.lien) {
      html += '<a href="' + projet.lien + '" target="_blank" '
            + 'style="display:inline-block;margin-top:8px;font-size:11px;color:#245edc;">'
            + '🔗 Voir le projet</a>';
    }

  } else {
    /* Compétence sélectionnée */
    var comp = DATA.competences.find(function(c) { return c.id === id; });
    if (!comp) return;

    var niveauxLabel = {
      debutant: 'Débutant', intermediaire: 'Intermédiaire',
      avance: 'Avancé', expert: 'Expert'
    };

    html += '<p><strong>' + comp.code + ' — ' + comp.nom + '</strong>'
          + ' <span class="badge badge-' + comp.niveau + '" style="margin-left:6px;">'
          + niveauxLabel[comp.niveau] + '</span></p>';
    html += '<p style="margin-top:4px;">' + comp.description + '</p>';

    /* Projets associés */
    if (idsLies.length) {
      html += '<p style="margin-top:8px;"><strong>Projets associés :</strong></p>';
      idsLies.forEach(function(pid) {
        var pr = DATA.projets.find(function(x) { return x.id === pid; });
        if (pr) html += '<p style="margin-left:10px;">→ ' + pr.nom + '</p>';
      });
    }
  }

  zone.innerHTML = html;
}
