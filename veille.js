/*
================================================================
  veille.js — Logique de l'agrégateur RSS
================================================================
*/async function getArticles() {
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

getArticles();
