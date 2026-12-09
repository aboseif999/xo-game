
// Current player
let currentPlayer = "X";

// Game state
let gameActive = true;

// Get all board cells
const cells = document.querySelectorAll(".cell");


function handleCellClick(event) {

    const clickedCell = event.target;

    if (clickedCell.textContent !== "" || !gameActive) {
        return;
    }

    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add("occupied");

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

