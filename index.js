let board = Array(9).fill(null);
let currentPlayer = "X";
const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const startBtn = document.getElementById("start");
const playerXInput = document.getElementById("playerX");
const playerOInput = document.getElementById("playerO");
const playerNames = { X: "Jugador X", O: "Jugador O" };
function updateStatus() {
    if (!statusEl)
        return;
    const name = playerNames[currentPlayer] || currentPlayer;
    statusEl.textContent = `Turno: ${name} (${currentPlayer})`;
}
function checkWinner() {
    const combos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    for (const [a, b, c] of combos) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}
function enableBoard(enabled) {
    cells.forEach(c => {
        c.style.pointerEvents = enabled ? "auto" : "none";
    });
}
function resetBoard() {
    board = Array(9).fill(null);
    currentPlayer = "X";
    cells.forEach(c => { c.textContent = ""; c.classList.remove('x', 'o'); });
    updateStatus();
    enableBoard(true);
}
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if (!board[index]) {
            board[index] = currentPlayer;
            cell.textContent = currentPlayer;
            // Colorizar según jugador
            cell.classList.remove('x', 'o');
            cell.classList.add(currentPlayer === 'X' ? 'x' : 'o');
            const winner = checkWinner();
            if (winner) {
                const name = playerNames[winner] || winner;
                if (statusEl)
                    statusEl.textContent = `Ganador: ${name} (${winner})`;
                enableBoard(false);
            }
            else if (!board.includes(null)) {
                // Empate: se llenaron todas las casillas y no hay ganador
                if (statusEl)
                    statusEl.textContent = "Empate";
                enableBoard(false);
            }
            else {
                currentPlayer = currentPlayer === "X" ? "O" : "X";
                updateStatus();
            }
        }
    });
});
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        resetBoard();
    });
}
if (startBtn) {
    startBtn.addEventListener("click", () => {
        const nameX = playerXInput && playerXInput.value.trim() ? playerXInput.value.trim() : "Jugador X";
        const nameO = playerOInput && playerOInput.value.trim() ? playerOInput.value.trim() : "Jugador O";
        playerNames.X = nameX;
        playerNames.O = nameO;
        resetBoard();
    });
}
// Desactivar el tablero hasta que se pulse Iniciar (opcional)
enableBoard(false);
if (statusEl)
    statusEl.textContent = `Pulsa 'Iniciar juego' para comenzar`;
