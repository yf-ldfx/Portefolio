/*
================================================================
  commun.js — Fonctions partagées par toutes les pages
  Importé via : <script src="commun.js"></script>
================================================================
*/

/* ── Horloge dans la taskbar ────────────────────────────── */
function demarrerHorloge() {
  function maj() {
    var el = document.getElementById('horloge');
    if (!el) return;
    var d = new Date();
    el.textContent =
      String(d.getHours()).padStart(2,'0') + ':' +
      String(d.getMinutes()).padStart(2,'0');
  }
  maj();
  setInterval(maj, 1000);
}

/* ── Fermer une fenêtre au clic sur ✕ ─────────────────── */
function fermerFenetre(btn) {
  btn.closest('.fenetre').style.display = 'none';
}

/* Lance l'horloge automatiquement au chargement */
document.addEventListener('DOMContentLoaded', demarrerHorloge);
