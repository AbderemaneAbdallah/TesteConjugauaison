// Base de données des conjugaisons
const conjugations = {
    etre: {
        "Présent": ["je suis", "tu es", "il est", "nous sommes", "vous êtes", "ils sont"],
        "Imparfait": ["j'étais", "tu étais", "il était", "nous étions", "vous étiez", "ils étaient"],
        "Passé simple": ["je fus", "tu fus", "il fut", "nous fûmes", "vous fûtes", "ils furent"],
        "Futur simple": ["je serai", "tu seras", "il sera", "nous serons", "vous serez", "ils seront"]
    },
    avoir: {
        "Présent": ["j'ai", "tu as", "il a", "nous avons", "vous avez", "ils ont"],
        "Imparfait": ["j'avais", "tu avais", "il avait", "nous avions", "vous aviez", "ils avaient"],
        "Passé simple": ["j'eus", "tu eus", "il eut", "nous eûmes", "vous eûtes", "ils eurent"],
        "Futur simple": ["j'aurai", "tu auras", "il aura", "nous aurons", "vous aurez", "ils auront"]
    }
};

// Fonction pour afficher la conjugaison d'un verbe
function displayConjugation(verb) {
    const displayDiv = document.getElementById('conjugation-display');
    const verbData = conjugations[verb];
    let html = '';

    // Parcourir chaque temps (Présent, Imparfait, etc.)
    for (const [tense, forms] of Object.entries(verbData)) {
        html += `<div class="tense-block">`;
        html += `<div class="tense-title">${tense}</div>`;
        html += `<div class="conjugation-grid">`;

        // Liste des pronoms pour l'affichage
        const pronouns = ["Je", "Tu", "Il/Elle", "Nous", "Vous", "Ils/Elles"];
        
        for (let i = 0; i < forms.length; i++) {
            html += `<span class="person">${pronouns[i]}</span>`;
            html += `<span class="verb-form">${forms[i]}</span>`;
        }
        html += `</div></div>`;
    }

    displayDiv.innerHTML = html;
}

// --- Gestion des boutons et de l'interface ---
document.addEventListener('DOMContentLoaded', () => {
    // Afficher "être" par défaut au chargement
    displayConjugation('etre');

    // Ajouter l'événement aux boutons
    const buttons = document.querySelectorAll('.verb-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Enlever la classe 'active' de tous les boutons
            buttons.forEach(b => b.classList.remove('active'));
            // Ajouter la classe 'active' au bouton cliqué
            btn.classList.add('active');
            // Afficher la conjugaison du verbe choisi
            displayConjugation(btn.dataset.verb);
        });
    });
});

// --- Enregistrement du Service Worker (pour la partie PWA) ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker enregistré avec succès: ', registration.scope);
            })
            .catch(err => {
                console.log('Échec de l\'enregistrement du ServiceWorker: ', err);
            });
    });
}