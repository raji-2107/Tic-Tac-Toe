let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameMode = 'player';
let gameActive = true;
let scores = {
    player1: 0,
    player2: 0,
    draws: 0
};
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]
];
function setGameMode(mode) {
    gameMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const player2Label = document.getElementById('player2-label');
    if (mode === 'ai') {
        player2Label.textContent = 'AI (O)';
    } else {
        player2Label.textContent = 'Player 2 (O)';
    }
    resetGame();
}
function makeMove(index) {
    if (board[index] !== '' || !gameActive) {
        return;
    }
    board[index] = currentPlayer;
    updateBoard();
    if (checkWinner()) {
        endGame(`Player ${currentPlayer} wins! 🎉`);
        if (currentPlayer === 'X') {
            scores.player1++;
        } else {
            scores.player2++;
        }
        updateScores();
        return;
    }
    if (board.every(cell => cell !== '')) {
        endGame("It's a draw! 🤝");
        scores.draws++;
        updateScores();
        return;
    }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateCurrentPlayer();
    if (gameMode === 'ai' && currentPlayer === 'O' && gameActive) {
        setTimeout(() => {
            makeAIMove();
        }, 500);
    }
}
function makeAIMove() {
    if (!gameActive) return;
    let aiMove = findBestMove('O');
    if (aiMove !== -1) {
        board[aiMove] = 'O';
        updateBoard();
        if (checkWinner()) {
            endGame("AI wins! 🤖");
            scores.player2++;
            updateScores();
            return;
        }
    } else {
        aiMove = findBestMove('X');
        if (aiMove !== -1) {
            board[aiMove] = 'O';
        } else {
            const emptyCells = board.map((cell, index) => cell === '' ? index : null).filter(index => index !== null);
            if (emptyCells.length > 0) {
                const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
                board[randomIndex] = 'O';
            }
        }
        updateBoard();
    }
    if (board.every(cell => cell !== '')) {
        endGame("It's a draw! 🤝");
        scores.draws++;
        updateScores();
        return;
    }
    currentPlayer = 'X';
    updateCurrentPlayer();
}
function findBestMove(player) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        const cells = [board[a], board[b], board[c]];  
        if (cells.filter(cell => cell === player).length === 2 && cells.includes('')) {
            return condition[cells.indexOf('')];
        }
    }
    return -1;
}
function checkWinner() {
    return winningConditions.some(condition => {
        const [a, b, c] = condition;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}
function updateBoard() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
        cell.textContent = board[index];
        cell.disabled = board[index] !== '';
        cell.className = `cell ${board[index].toLowerCase()}`;
    });
}
function updateCurrentPlayer() {
    const currentPlayerElement = document.getElementById('current-player');
    if (gameActive) {
        if (gameMode === 'ai' && currentPlayer === 'O') {
            currentPlayerElement.textContent = 'AI is thinking...';
        } else {
            currentPlayerElement.textContent = `Current Player: ${currentPlayer}`;
        }
    }
}
function updateScores() {
    document.getElementById('player1-score').textContent = scores.player1;
    document.getElementById('player2-score').textContent = scores.player2;
    document.getElementById('draw-score').textContent = scores.draws;
}
function endGame(message) {
    gameActive = false;
    const winnerMessage = document.getElementById('winner-message');
    winnerMessage.textContent = message;   
    if (message.includes('draw')) {
        winnerMessage.className = 'winner-message draw';
    } else {
        winnerMessage.className = 'winner-message winner';
    }
    document.getElementById('current-player').textContent = '';
    document.querySelectorAll('.cell').forEach(cell => {
        cell.disabled = true;
    });
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    document.getElementById('winner-message').textContent = '';
    document.getElementById('winner-message').className = 'winner-message';
    updateBoard();
    updateCurrentPlayer();
        document.querySelectorAll('.cell').forEach(cell => {
        cell.disabled = false;
        cell.className = 'cell';
    });
}
document.addEventListener('DOMContentLoaded', function() {
    updateBoard();
    updateCurrentPlayer();
    updateScores();
});