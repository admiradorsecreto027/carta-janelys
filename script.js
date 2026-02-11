document.addEventListener('DOMContentLoaded', () => {
    const petalsContainer = document.querySelector('.petals-background');
    const numPetals = 15; // Número de pétalos

    for (let i = 0; i < numPetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.left = Math.random() * 100 + '%'; // Posición horizontal aleatoria
        petal.style.animationDelay = Math.random() * 10 + 's'; // Delay aleatorio
        petalsContainer.appendChild(petal);
    }
});// Código anterior para pétalos dinámicos (si lo usas)
document.addEventListener('DOMContentLoaded', () => {
    const petalsContainer = document.querySelector('.petals-background');
    const numPetals = 15;

    for (let i = 0; i < numPetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDelay = Math.random() * 10 + 's';
        petalsContainer.appendChild(petal);
    }

    // Funcionalidad del botón confeti
    const confettiBtn = document.getElementById('confetti-btn');
    confettiBtn.addEventListener('click', () => {
        // Lanzar confeti con colores rosados
        confetti({
            particleCount: 100, // Número de partículas
            spread: 70, // Ángulo de dispersión
            origin: { y: 0.6 }, // Desde arriba
            colors: ['#ffb3d9', '#ff66b3', '#ff99cc', '#ffe6f2'] // Colores rosados
        });
    });
});