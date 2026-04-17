const envelope = document.getElementById('envelope');
const mainContent = document.getElementById('mainContent');

envelope.addEventListener('click', () => {
    // Escondemos el sobre con una animación
    const music = document.getElementById('bgMusic');
music.play();
    envelope.style.opacity = '0';
    envelope.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        envelope.style.display = 'none';
        // Mostramos el contenido del regalo
        mainContent.classList.add('visible');
    }, 500);
});
function spawnHearts() {
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '❤️'; 
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 5000);
        }, i * 100); // Salen uno tras otro
    }
}
window.addEventListener('scroll', () => {
    const blocks = document.querySelectorAll('.message-block');
    blocks.forEach(block => {
        const blockTop = block.getBoundingClientRect().top;
        if (blockTop < window.innerHeight * 0.8) {
            block.classList.add('reveal');
        }
    });
});
const loveButton = document.getElementById('loveButton');
const phrases = [ 
    
];
loveButton.addEventListener('click', () => {
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    spawnHearts(); // ¡Que lluevan corazones también!
});

// 2. Mensajes que aparecen y flotan solos
function createFloatingText() {
    const container = document.getElementById('floating-words-container');
    
    // Si no encuentra el contenedor o la lista, no hace nada
    if (!container || !phrases || phrases.length === 0) return;

    const word = document.createElement('div');
    word.classList.add('floating-phrase');
    
    // Selecciona una frase al azar de tu lista
    const chosenPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    word.innerText = chosenPhrase;
    
    // Posición aleatoria
    word.style.left = Math.random() * 80 + "vw";
    word.style.top = Math.random() * 80 + "vh";
    
    container.appendChild(word);
    
    // Animación para que desaparezca
    setTimeout(() => {
        word.style.transition = "opacity 2s";
        word.style.opacity = "0";
        setTimeout(() => word.remove(), 2000);
    }, 3000);
}


// Esto hace que las frases empiecen a salir cada 4 segundos
setInterval(createFloatingText, 4000);
const mainHeart = document.getElementById('mainHeart');

mainHeart.addEventListener('click', () => {
    // Explosión de colores maximalista
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
});

function createConfetti() {
    const colors = ['#ff0000', '#0000ff', '#ffffff', '#ffff00'];
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = '50vw';
    confetti.style.top = '50vh';
    confetti.style.zIndex = '1000';
    document.body.appendChild(confetti);

    const destinationX = (Math.random() - 0.5) * 1000;
    const destinationY = (Math.random() - 0.5) * 1000;

    confetti.animate([
        { transform: 'translate(0, 0)', opacity: 1 },
        { transform: `translate(${destinationX}px, ${destinationY}px) rotate(720deg)`, opacity: 0 }
    ], {
        duration: 2000,
        easing: 'cubic-bezier(0, .9, .57, 1)',
        fill: 'forwards'
    });

    setTimeout(() => confetti.remove(), 2000);
}