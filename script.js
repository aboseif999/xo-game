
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
