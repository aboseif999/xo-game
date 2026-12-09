let scoreX = 0;
let scoreO = 0;
let draws = 0;
// Current player
let currentPlayer = "X";

// Game state
let gameActive = true;

// Get all board cells
const cells = document.querySelectorAll(".cell");


function updateScore() {
    document.getElementById("scoreX").textContent = scoreX;
    document.getElementById("scoreO").textContent = scoreO;
    document.getElementById("draws").textContent = draws;
}
function handleCellClick(event) {

    const clickedCell = event.target;

    if (clickedCell.textContent !== "" || !gameActive) {
        return;
    }

    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add("occupied");

    // Check for winner
    const winningCombination = checkWinner();

    if (winningCombination) {
        gameActive = false;

        winningCombination.forEach(index => {
            cells[index].classList.add("winning-cell");
        });

        if (currentPlayer === "X") {
    scoreX++;
} else {
    scoreO++;
}

updateScore();
alert(currentPlayer + " Wins!");
        return;
    }

    // Check for draw
    const isDraw = [...cells].every(
        cell => cell.textContent !== ""
    );

    if (isDraw) {
        gameActive = false;
        draws++;
updateScore();
alert("It's a Draw!");
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}


cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});



const winningCombinations = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonals
    [0, 4, 8],
    [2, 4, 6]
];


function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ) {
            return combination;
        }
    }

    return null;
}
function restartGame() {
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("occupied", "winning-cell");
    });

    currentPlayer = "X";
    gameActive = true;
}

function resetScore() {
    scoreX = 0;
    scoreO = 0;
    draws = 0;

    updateScore();
    restartGame();
}

document.getElementById("restart").addEventListener("click", restartGame);

document.getElementById("resetScore").addEventListener("click", resetScore);
