/*
================================================================
  veille.js — Logique de l'agrégateur RSS
================================================================
*/
let sourceSelectionnee = 'tous';
async function getArticles() {
    try {
        const response = await fetch('./feeds_test.json');

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const sources = await response.json();

        const container = document.getElementById('liste-articles');

        container.innerHTML = '';

        sources.forEach(source => {
            source.posts.forEach(article => {

                const div = document.createElement('div');

                div.innerHTML = `
                    <h3>
                        <a href="${article.link}" target="_blank">
                            ${article.title}
                        </a>
                    </h3>

                    <p>${source["Titre de la source"]}</p>

                    <small>${article.author || ''}</small>
                `;

                container.appendChild(div);
            });
        });

    } catch (error) {
        console.error(error);

        document.getElementById('liste-articles').innerHTML =
            `<p>Erreur : ${error.message}</p>`;
    }
}
function selectionnerFlux(element, nomSource) {

    // Mémoriser la source sélectionnée
    sourceSelectionnee = nomSource;

    // Mettre à jour le bouton actif
    document.querySelectorAll('.flux-item').forEach(flux => {
        flux.classList.remove('actif');
    });

    element.classList.add('actif');

    // Afficher ou masquer les articles selon leur source
    document.querySelectorAll('#liste-articles > div').forEach(article => {

        const source = article.querySelector('p')?.textContent.trim();

        if (nomSource === 'tous' || source === nomSource) {
            article.style.display = '';
        } else {
            article.style.display = 'none';
        }

    });
}

getArticles();
