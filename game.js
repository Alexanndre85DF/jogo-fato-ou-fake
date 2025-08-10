const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameAudio = document.getElementById('gameAudio');

// Configurações do jogo
const GRID_SIZE = 20;
const CANVAS_SIZE = 400;
canvas.width = CANVAS_SIZE;
canvas.height = CANVAS_SIZE;

// Estados do jogo
let snake = [];
let direction = 'right';
let food = null;
let score = 0;
let level = 1;
let foodCount = 0;
let lives = 3;
let gameSpeed = 150;
let gameStarted = false;
let gameInterval = null;

// Configurações de nível
const FOODS_PER_LEVEL = {
    1: 3,  // Nível 1: 3 comidas
    2: 4,  // Nível 2: 4 comidas
    3: 5,  // Nível 3: 5 comidas
    4: 6,  // Nível 4: 6 comidas
    5: 7,  // Nível 5: 7 comidas
    6: 8,  // Nível 6: 8 comidas
    7: 9,  // Nível 7: 9 comidas
    8: 10, // Nível 8: 10 comidas
    9: 11, // Nível 9: 11 comidas
    10: 12 // Nível 10: 12 comidas
};

// Adicionar no início do arquivo
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (isMobile) {
    // Adicionar eventos de touch
    document.getElementById('upBtn').addEventListener('touchstart', () => handleTouchControl('ArrowUp'));
    document.getElementById('downBtn').addEventListener('touchstart', () => handleTouchControl('ArrowDown'));
    document.getElementById('leftBtn').addEventListener('touchstart', () => handleTouchControl('ArrowLeft'));
    document.getElementById('rightBtn').addEventListener('touchstart', () => handleTouchControl('ArrowRight'));
}

function handleTouchControl(key) {
    // Prevenir comportamento padrão do touch
    event.preventDefault();
    
    if (!gameStarted) {
        gameStarted = true;
        gameInterval = setInterval(gameLoop, gameSpeed);
        gameAudio.play().catch(error => console.log("Erro ao reproduzir áudio:", error));
    }

    switch (key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
}

// Adicionar variáveis para controle de escala
let canvasScale = 1;
let scaledGridSize = GRID_SIZE;

// Modificar a função resizeCanvas
function resizeCanvas() {
    if (isMobile) {
        const container = document.querySelector('.game-container');
        const maxWidth = Math.min(container.clientWidth - 20, 350);
        canvas.width = maxWidth;
        canvas.height = maxWidth;
        
        // Calcular a escala baseada no tamanho do canvas
        canvasScale = maxWidth / CANVAS_SIZE;
        scaledGridSize = GRID_SIZE * canvasScale;
        
        // Ajustar o contexto para a nova escala
        ctx.scale(canvasScale, canvasScale);
    }
}

// Inicializar ou recuperar estado do jogo
function initializeGame() {
    // Verificar se existe um nome de jogador
    const playerName = localStorage.getItem('playerName');
    if (!playerName) {
        window.location.href = 'index.html';
        return;
    }

    const savedState = localStorage.getItem('gameState');
    if (savedState) {
        const state = JSON.parse(savedState);
        snake = state.snake;
        score = state.score;
        level = state.level;
        lives = state.lives;
        // Ajustar velocidade baseado no nível
        gameSpeed = Math.max(150 - (level - 1) * 10, 80);
    } else {
        snake = [
            { x: 3 * GRID_SIZE, y: 3 * GRID_SIZE },
            { x: 2 * GRID_SIZE, y: 3 * GRID_SIZE },
            { x: 1 * GRID_SIZE, y: 3 * GRID_SIZE }
        ];
    }
    
    direction = 'right';
    foodCount = 0;
    food = generateFood();
    
    // Atualizar interface
    updateScore();
    updateLives();
    document.getElementById('levelValue').textContent = level;
    
    // Apenas desenhar o estado inicial
    draw();
}

// Modificar a função generateFood
function generateFood() {
    const gridCells = Math.floor(CANVAS_SIZE / GRID_SIZE);
    const position = {
        x: Math.floor(Math.random() * gridCells) * GRID_SIZE,
        y: Math.floor(Math.random() * gridCells) * GRID_SIZE
    };
    
    // Verificar se a comida não está sobre a cobra
    const isOnSnake = snake.some(segment => 
        segment.x === position.x && segment.y === position.y
    );
    
    if (isOnSnake) {
        return generateFood();
    }
    
    return position;
}

// Modificar o controle de teclado
document.addEventListener('keydown', (event) => {
    if (!gameStarted) {
        // Iniciar o movimento apenas quando pressionar a primeira tecla válida
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
            gameStarted = true;
            gameInterval = setInterval(gameLoop, gameSpeed);
            // Iniciar o áudio quando o jogo começar
            gameAudio.play().catch(error => console.log("Erro ao reproduzir áudio:", error));
        }
        // Retornar se não for uma tecla válida
        if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
            return;
        }
    }

    // Controles normais do jogo
    switch (event.key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
});

// Modificar a função updateSnake para usar a escala correta
function updateSnake() {
    const head = { ...snake[0] };
    
    switch (direction) {
        case 'up':
            head.y -= GRID_SIZE;
            break;
        case 'down':
            head.y += GRID_SIZE;
            break;
        case 'left':
            head.x -= GRID_SIZE;
            break;
        case 'right':
            head.x += GRID_SIZE;
            break;
    }
    
    // Verificar colisões com as paredes
    if (head.x < 0 || head.x >= CANVAS_SIZE || 
        head.y < 0 || head.y >= CANVAS_SIZE) {
        loseLife();
        return;
    }
    
    // Verificar colisão com o próprio corpo
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        loseLife();
        return;
    }
    
    snake.unshift(head);
    
    // Verificar se comeu a comida
    if (food && head.x === food.x && head.y === food.y) {
        score += 100;
        foodCount++;
        updateScore();
        food = generateFood();
        
        if (foodCount >= FOODS_PER_LEVEL[level]) {
            showQuestion();
        }
    } else {
        snake.pop();
    }
}

function loseLife() {
    lives--;
    if (lives <= 0) {
        gameOver();
    } else {
        resetPosition();
        // Continuar tocando o áudio mesmo após perder uma vida
    }
}

function resetPosition() {
    // Manter o tamanho atual da cobra, mas reposicionar
    const snakeLength = snake.length;
    snake = [];
    for (let i = 0; i < snakeLength; i++) {
        snake.push({
            x: (3 - i) * GRID_SIZE,
            y: 3 * GRID_SIZE
        });
    }
    direction = 'right';
    updateLives();
}

function gameOver() {
    clearInterval(gameInterval);
    gameAudio.pause();
    gameAudio.currentTime = 0;
    
    const playerName = localStorage.getItem('playerName');
    
    // Salvar pontuação no ranking
    const rankings = JSON.parse(localStorage.getItem('rankings')) || [];
    rankings.push({
        name: playerName,
        score: score,
        date: new Date().toISOString()
    });
    
    // Manter apenas as top 100 pontuações
    rankings.sort((a, b) => b.score - a.score);
    if (rankings.length > 100) {
        rankings.length = 100;
    }
    
    localStorage.setItem('rankings', JSON.stringify(rankings));
    
    const shareUrl = window.location.origin; // Pega a URL base do jogo
    const shareMessage = encodeURIComponent(`🎮 ${playerName} fez ${score} pontos no Smart Snake! 🐍\nJogue você também: ${shareUrl}`);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${shareMessage}`;

    const gameOverScreen = document.createElement('div');
    gameOverScreen.className = 'game-over-screen';
    
    gameOverScreen.innerHTML = `
        <div class="game-over-content">
            <h1 class="game-over-title">Game Over</h1>
            <div class="final-score">Pontuação final: ${score}</div>
            <div class="button-container">
                <button class="game-over-btn" onclick="returnToHome()">Voltar</button>
                <a href="${whatsappUrl}" target="_blank" class="share-btn">
                    <svg class="share-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.828z"/>
                    </svg>
                    Compartilhar
                </a>
            </div>
        </div>
    `;
    
    document.body.appendChild(gameOverScreen);
}

function returnToHome() {
    localStorage.removeItem('gameState');
    window.location.href = 'index.html';
}

function showQuestion() {
    clearInterval(gameInterval);
    gameAudio.pause();
    gameAudio.currentTime = 0;
    
    // Save current game state
    localStorage.setItem('gameState', JSON.stringify({
        score,
        level,
        lives,
        snake
    }));
    
    // Check if game is completed (level 10)
    if (level === 10 && foodCount >= FOODS_PER_LEVEL[level]) {
        victory();
    } else {
        window.location.href = 'question.html';
    }
}

function victory() {
    clearInterval(gameInterval);
    gameAudio.pause();
    gameAudio.currentTime = 0;
    
    const playerName = localStorage.getItem('playerName');
    
    // Save score to ranking
    const rankings = JSON.parse(localStorage.getItem('rankings')) || [];
    rankings.push({
        name: playerName,
        score: score,
        date: new Date().toISOString(),
        completed: true // Add flag to indicate game completion
    });
    
    // Keep only top 100 scores
    rankings.sort((a, b) => b.score - a.score);
    if (rankings.length > 100) {
        rankings.length = 100;
    }
    
    localStorage.setItem('rankings', JSON.stringify(rankings));
    
    const shareUrl = window.location.origin;
    const shareMessage = encodeURIComponent(`🎮 ${playerName} ZEROU o Smart Snake com ${score} pontos! 🐍\nNível máximo alcançado! 🏆\nJogue você também: ${shareUrl}`);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${shareMessage}`;

    const victoryScreen = document.createElement('div');
    victoryScreen.className = 'game-over-screen victory';
    
    victoryScreen.innerHTML = `
        <div class="game-over-content victory">
            <h1 class="victory-title">Parabéns!</h1>
            <div class="victory-text">Você zerou o jogo!</div>
            <div class="final-score">Pontuação final: ${score}</div>
            <div class="button-container">
                <button class="game-over-btn" onclick="returnToHome()">Voltar</button>
                <a href="${whatsappUrl}" target="_blank" class="share-btn">
                    <svg class="share-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.828z"/>
                    </svg>
                    Compartilhar
                </a>
            </div>
        </div>
    `;
    
    document.body.appendChild(victoryScreen);
    localStorage.removeItem('gameState');
}

function updateScore() {
    document.getElementById('scoreValue').textContent = score;
}

function updateLives() {
    const heartsContainer = document.querySelector('.lives');
    heartsContainer.innerHTML = '❤️'.repeat(lives);
}

// Modificar a função draw
function draw() {
    // Limpar o canvas e ajustar para a escala
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    
    // Desenhar fundo
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    // Desenhar a cobra
    ctx.fillStyle = '#ffd700';
    snake.forEach(segment => {
        ctx.fillRect(segment.x, segment.y, GRID_SIZE - 2, GRID_SIZE - 2);
    });
    
    // Desenhar a comida
    if (food) {
        ctx.fillStyle = '#ff4444';
        ctx.fillRect(food.x, food.y, GRID_SIZE - 2, GRID_SIZE - 2);
    }
}

// Modificar a função gameLoop
function gameLoop() {
    if (!gameStarted) return;
    updateSnake();
    draw();
}

// Adicionar evento de redimensionamento
window.addEventListener('resize', () => {
    resizeCanvas();
    draw();
});

// Chamar resizeCanvas na inicialização
resizeCanvas();

// Inicializar o jogo
initializeGame(); 