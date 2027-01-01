const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            cells[a].textContent === currentPlayer &&
            cells[b].textContent === currentPlayer &&
            cells[c].textContent === currentPlayer
        ) {
            return true;
        }
    }

    return false;
}

cells.forEach(function(cell) {
    cell.addEventListener("click", function() {

        if (!gameActive || cell.textContent !== "") {
            return;
        }

        cell.textContent = currentPlayer;

        if (checkWinner()) {
            statusText.textContent = "Player " + currentPlayer + " Wins!";
            gameActive = false;
            return;
        }

        const isDraw = [...cells].every(function(cell) {
            return cell.textContent !== "";
        });

        if (isDraw) {
            statusText.textContent = "It's a Draw!";
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        statusText.textContent = "Player " + currentPlayer + "'s Turn";
    });
});

restartButton.addEventListener("click", function() {
    cells.forEach(function(cell) {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X's Turn";
});