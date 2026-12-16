// Les actus sont préparées toutes les heures par GitHub (.github/workflows/actus.yml)
// dans le fichier news.json : plus besoin d'un relais extérieur comme allorigins.win.
const NEWS_URL = 'https://raw.githubusercontent.com/mohammedmouss/safeonweb/main/news.json';
const SITE_URL = 'https://safeonweb.be/fr/actualites';
const PIXELS_PAR_SECONDE = 70;

function creerActu(titre, lien, copie) {
    const li = document.createElement('li');
    li.className = 'news-item';
    const a = document.createElement('a');
    a.className = 'news-item--link';
    a.href = /^https:\/\//.test(lien) ? lien : SITE_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = titre;
    if (copie) {
        li.setAttribute('aria-hidden', 'true');
        a.tabIndex = -1;
    }
    const h3 = document.createElement('h3');
    h3.appendChild(a);
    li.appendChild(h3);
    return li;
}

async function afficherActus() {
    const liste = document.getElementById('scroll-list');
    try {
        const reponse = await fetch(NEWS_URL);
        if (!reponse.ok) throw new Error('HTTP ' + reponse.status);
        const actus = await reponse.json();
        if (!Array.isArray(actus) || !actus.length) throw new Error('Aucune actu');

        // La liste est affichée deux fois pour que le défilement boucle sans coupure
        liste.replaceChildren(
            ...actus.map(a => creerActu(a.title, a.link, false)),
            ...actus.map(a => creerActu(a.title, a.link, true))
        );
        liste.style.animationDuration = (liste.scrollWidth / 2 / PIXELS_PAR_SECONDE) + 's';
    } catch (erreur) {
        console.error('Actus Safeonweb indisponibles :', erreur);
        // Jamais de bande noire vide : on affiche au moins un lien vers le site
        liste.replaceChildren(creerActu('Voir les dernières alertes sur safeonweb.be', SITE_URL, false));
        liste.classList.add('fixe');
    }
}

document.addEventListener('DOMContentLoaded', afficherActus);
