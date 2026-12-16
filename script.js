// Configuración del juego
const GAME_CONFIG = {
    maxAttempts: 12,
    cardPairs: [
        { id: 1, name: 'Máscara de Pestañas', image: 'mascara.png' },
        { id: 2, name: 'Base de Maquillaje', image: 'base.png' },
        { id: 3, name: 'Corrector', image: 'corrector.png' },
        { id: 4, name: 'Gloss Labial', image: 'gloss.png' },
        { id: 5, name: 'Blush', image: 'blush.png' },
        { id: 6, name: 'Sombras', image: 'sombras.png' },
        { id: 7, name: 'Delineador', image: 'delineador.png' },
        { id: 8, name: 'Rubor', image: 'rubor.png' }
    ]
};

// Estado del juego
let gameState = {
    attempts: 0,
    matches: 0,
    flippedCards: [],
    canFlip: true
};

// Elementos del DOM
const elements = {
    welcomeScreen: document.getElementById('welcome-screen'),
    gameScreen: document.getElementById('game-screen'),
    endScreen: document.getElementById('end-screen'),
    gameBoard: document.getElementById('game-board'),
    attemptsCount: document.getElementById('attempts-count'),
    matchesCount: document.getElementById('matches-count'),
    startButton: document.getElementById('start-game'),
    playAgainButton: document.getElementById('play-again'),
    endMessage: document.getElementById('end-message'),
    endDescription: document.getElementById('end-description')
};

// Inicialización del juego
function initGame() {
    elements.startButton.addEventListener('click', startGame);
    elements.playAgainButton.addEventListener('click', resetGame);
}

// Iniciar el juego
function startGame() {
    elements.welcomeScreen.classList.add('hidden');
    elements.gameScreen.classList.remove('hidden');
    elements.endScreen.classList.add('hidden');
    createCards();
    updateUI();
}

// Crear las cartas del juego
function createCards() {
    const cards = [...GAME_CONFIG.cardPairs, ...GAME_CONFIG.cardPairs];
    shuffleArray(cards);
    
    elements.gameBoard.innerHTML = '';
    cards.forEach((card, index) => {
        const cardElement = createCardElement(card, index);
        elements.gameBoard.appendChild(cardElement);
    });
}

// Crear elemento de carta
function createCardElement(card, index) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.dataset.cardId = card.id;
    cardDiv.dataset.index = index;
    
    const frontDiv = document.createElement('div');
    frontDiv.className = 'card-front';
    const img = document.createElement('img');
    img.src = `images/${card.image}`;
    img.alt = card.name;
    frontDiv.appendChild(img);
    
    const backDiv = document.createElement('div');
    backDiv.className = 'card-back';
    
    cardDiv.appendChild(frontDiv);
    cardDiv.appendChild(backDiv);
    
    cardDiv.addEventListener('click', () => flipCard(cardDiv));
    
    return cardDiv;
}

// Voltear carta
function flipCard(cardElement) {
    if (!gameState.canFlip || cardElement.classList.contains('flipped')) return;
    
    cardElement.classList.add('flipped');
    gameState.flippedCards.push(cardElement);
    
    if (gameState.flippedCards.length === 2) {
        gameState.canFlip = false;
        checkMatch();
    }
}

// Verificar coincidencia
function checkMatch() {
    const [card1, card2] = gameState.flippedCards;
    const match = card1.dataset.cardId === card2.dataset.cardId;
    
    if (match) {
        gameState.matches++;
        gameState.flippedCards = [];
        gameState.canFlip = true;
    } else {
        gameState.attempts++;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            gameState.flippedCards = [];
            gameState.canFlip = true;
        }, 1000);
    }
    
    updateUI();
    checkGameEnd();
}

// Actualizar interfaz
function updateUI() {
    elements.attemptsCount.textContent = gameState.attempts;
    elements.matchesCount.textContent = gameState.matches;
}

// Verificar fin del juego
function checkGameEnd() {
    if (gameState.matches === GAME_CONFIG.cardPairs.length) {
        showEndScreen(true);
    } else if (gameState.attempts >= GAME_CONFIG.maxAttempts) {
        showEndScreen(false);
    }
}

// Mostrar pantalla final
function showEndScreen(won) {
    elements.gameScreen.classList.add('hidden');
    elements.endScreen.classList.remove('hidden');
    
    if (won) {
        elements.endMessage.textContent = '¡Felicitaciones!';
        elements.endDescription.innerHTML = '¡Has ganado un 20% de descuento en tu próxima compra en Sephora!<br><br><strong>CÓDIGO: MEMOTESTSEPHORA20</strong>';
    } else {
        elements.endMessage.textContent = '¡Sigue intentando!';
        elements.endDescription.textContent = 'No te rindas, vuelve a intentarlo para ganar tu descuento.';
    }
}

// Reiniciar juego
function resetGame() {
    gameState = {
        attempts: 0,
        matches: 0,
        flippedCards: [],
        canFlip: true
    };
    elements.endScreen.classList.add('hidden');
    elements.welcomeScreen.classList.remove('hidden');
}

// Función auxiliar para mezclar array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Iniciar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', initGame); 