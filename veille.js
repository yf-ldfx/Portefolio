/*
================================================================
  veille.js — Logique de l'agrégateur RSS
================================================================
*/

var PROXY = 'https://api.allorigins.win/get?url=';
var mesFlux = [];
var tousLesArticles = [];
var fluxSelectionne = 'tous';
var filtreActif = 'tous';

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('sous-titre').textContent =
    '▶ ' + DATA.profil.nom + ' ◀';
});

function ajouterFlux() {
  var url = document.getElementById('champ-rss').value.trim();
  if (!url) return;
  var nom = url.replace(/^https?:\/\//, '').split('/')[0];
  document.getElementById('champ-rss').value = '';
  ajouterFluxObjet(nom, url);
}

function ajouterFluxRapide(nom, url) { ajouterFluxObjet(nom, url); }

function ajouterFluxObjet(nom, url) {
  if (mesFlux.find(function(f) { return f.url === url; })) return;
  var flux = { nom: nom, url: url, articles: [], enChargement: true, erreur: false };
  mesFlux.push(flux);
  afficherSidebar();
  chargerFlux(flux);
}

function chargerFlux(flux) {
  fetch(PROXY + encodeURIComponent(flux.url))
    .then(function(r) { return r.json(); })
    .then(function(d) {
      var xml = new DOMParser().parseFromString(d.contents, 'text/xml');
      flux.articles = Array.from(xml.querySelectorAll('item,entry')).map(function(it, i) {
        return {
          titre:   (it.querySelector('title')?.textContent || 'Sans titre').trim(),
          lien:    (it.querySelector('link')?.textContent || it.querySelector('link')?.getAttribute('href') || '#').trim(),
          resume:  (it.querySelector('description,summary')?.textContent || '').replace(/<[^>]*>/g,'').slice(0,130) + '…',
          date:    it.querySelector('pubDate,published,updated')?.textContent || '',
          nomFlux: flux.nom, nonLu: true, favori: false,
          id:      flux.url + '_' + i
        };
      });
      flux.enChargement = false;
      tousLesArticles = mesFlux.flatMap(function(f) { return f.articles; });
      afficherSidebar(); afficherArticles();
    })
    .catch(function() {
      flux.enChargement = false; flux.erreur = true;
      afficherSidebar(); afficherArticles();
    });
}

function afficherSidebar() {
  var el = document.getElementById('liste-flux');
  var unu = tousLesArticles.filter(function(a) { return a.nonLu; }).length;
  var html = '<div class="flux-item ' + (fluxSelectionne==='tous'?'actif':'') + '" onclick="selectionnerFlux(this,\'tous\')">'
           + '<div class="flux-icone">★</div><span>Tous</span>'
           + '<span class="flux-compte">' + unu + '</span></div>';
  mesFlux.forEach(function(f) {
    var u = f.articles.filter(function(a) { return a.nonLu; }).length;
    var icone = f.enChargement ? '⏳' : f.erreur ? '⚠' : 'R';
    var actif = fluxSelectionne === f.url ? 'actif' : '';
    html += '<div class="flux-item ' + actif + '" onclick="selectionnerFlux(this,\'' + f.url + '\')">'
          + '<div class="flux-icone" style="font-size:9px;">' + icone + '</div>'
          + '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + f.nom + '</span>'
          + '<span class="flux-compte">' + u + '</span></div>';
  });
  el.innerHTML = html;
  document.getElementById('compte-tous').textContent = unu;
}

function selectionnerFlux(el, url) {
  fluxSelectionne = url;
  afficherSidebar(); afficherArticles();
}

function filtrerArticles(btn, f) {
  filtreActif = f;
  document.querySelectorAll('.btn-filtre').forEach(function(b) { b.classList.remove('actif'); });
  btn.classList.add('actif');
  afficherArticles();
}

function afficherArticles() {
  var wrap = document.getElementById('liste-articles');
  if (!mesFlux.length) { wrap.innerHTML = '<div class="rss-vide">📡 Ajoute un flux RSS pour commencer.</div>'; return; }
  if (mesFlux.some(function(f) { return f.enChargement; }) && !tousLesArticles.length) {
    wrap.innerHTML = '<div class="rss-vide"><div class="chargement-cercle"></div>Chargement…</div>'; return;
  }
  var arts = fluxSelectionne === 'tous'
    ? tousLesArticles
    : (mesFlux.find(function(f) { return f.url === fluxSelectionne; })?.articles || []);
  if (filtreActif === 'non-lu') arts = arts.filter(function(a) { return a.nonLu; });
  if (filtreActif === 'favori') arts = arts.filter(function(a) { return a.favori; });
  if (!arts.length) { wrap.innerHTML = '<div class="rss-vide">Aucun article.</div>'; return; }
  wrap.innerHTML = arts.map(function(a) {
    return '<div class="article-carte ' + (a.nonLu?'non-lu':'') + '" onclick="marquerLu(\'' + a.id + '\')">'
         + '<div class="article-source"><div class="source-point"></div>' + a.nomFlux
         + '<button onclick="event.stopPropagation();basculerFavori(\'' + a.id + '\')" style="background:none;border:none;cursor:pointer;font-size:12px;padding:0;margin-left:4px;">' + (a.favori?'⭐':'☆') + '</button></div>'
         + '<div class="article-titre"><a href="' + a.lien + '" target="_blank" onclick="event.stopPropagation()">' + a.titre + '</a></div>'
         + '<p class="article-resume">' + a.resume + '</p>'
         + '<p class="article-date">' + (a.date ? new Date(a.date).toLocaleDateString('fr-FR') : '') + '</p>'
         + '</div>';
  }).join('');
}

function marquerLu(id) {
  var a = tousLesArticles.find(function(x) { return x.id === id; });
  if (a) { a.nonLu = false; afficherSidebar(); afficherArticles(); }
}

function basculerFavori(id) {
  var a = tousLesArticles.find(function(x) { return x.id === id; });
  if (a) { a.favori = !a.favori; afficherArticles(); }
}

function actualiserTout() {
  mesFlux.forEach(function(f) { f.enChargement = true; chargerFlux(f); });
  afficherSidebar();
}
