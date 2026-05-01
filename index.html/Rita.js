const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionText = document.getElementById('question');
const gifImage = document.getElementById('gif-image');
const shyText = document.getElementById('shy-text');
const card = document.getElementById('main-card');

noBtn.addEventListener('mouseover', () => {
    // Fait disparaître le petit texte en dessous dès qu'il commence à fuir
    shyText.style.display = 'none';

    // Passe le bouton en position absolue par rapport à la carte blanche
    noBtn.style.position = 'absolute';

    // Calcule l'espace disponible uniquement à l'intérieur de la carte blanche
    const max_X = card.clientWidth - noBtn.clientWidth;
    const max_Y = card.clientHeight - noBtn.clientHeight;

    // Génère des coordonnées aléatoires qui ne dépassent pas la carte
    // On ajoute un petit padding (20px) pour éviter qu'il touche les bords
    const randomX = Math.floor(Math.random() * (max_X - 40)) + 20;
    const randomY = Math.floor(Math.random() * (max_Y - 40)) + 20;

    // Applique la nouvelle position
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

yesBtn.addEventListener('click', () => {
    // Ce qui se passe quand elle clique sur "Yes" (comme dans la vidéo)
    questionText.innerHTML = "YAY! I LOVE YOU SO MUCH! ❤️❤️❤️❤️❤️🎉";
    gifImage.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; // Un gif de bisou pour fêter ça
    
    // Cache les boutons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    
    // Si tu utilises le PHP, envoie la requête ici
    fetch('save_response.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer: 'YES' })
    });
});
