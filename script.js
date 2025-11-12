"use strict";

// Elementi

const gameCells = document.querySelectorAll(".game-cell");
const overlay = document.querySelector(".overlay");
const modal = document.querySelector(".modal");
const winMsg = document.querySelector(".end-game-msg");
const resetGame = document.querySelector(".reset-btn");
const footer = document.querySelector("footer");

// Game

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let currentPlayer = "X";
let holderCells = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const init = function () {
  footer.textContent = `Turn: ${currentPlayer}`;
  gameCells.forEach((cell) => cell.addEventListener("click", cellClicked));
};

const cellClicked = function (e) {
  const cell = e.currentTarget;

  if (!gameActive) return;
  if (cell.textContent !== "") return;

  if (currentPlayer === "O") {
    cell.style.color = "#1864ab";
  }

  const cellIndex = +cell.dataset.num;

  holderCells[cellIndex] = `${currentPlayer}`;

  updateCell(cell);
  checkWinner();

  if (gameActive) switchPlayer();
};

const updateCell = function (cell) {
  cell.textContent = `${currentPlayer}`;
  cell.style.pointerEvents = "none";
};

const checkWinner = function () {
  let winner = false;

  for (let i = 0; i < winningPatterns.length; i++) {
    const cells = winningPatterns[i];
    const cell1 = holderCells[cells[0]];
    const cell2 = holderCells[cells[1]];
    const cell3 = holderCells[cells[2]];

    if (cell1 === "" || cell2 === "" || cell3 === "") continue;

    if (cell1 === cell2 && cell1 === cell3) {
      winner = true;
      break;
    }
  }

  if (winner) {
    gameActive = false;
    showModal();
    winMsg.textContent = `${currentPlayer} wins`;
    return;
  }

  if (!holderCells.includes("")) {
    gameActive = false;
    showModal();
    winMsg.textContent = "Draw";
  }
};

const switchPlayer = function () {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  footer.textContent = `Turn: ${currentPlayer}`;
};

const showModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

resetGame.addEventListener("click", function () {
  location.reload();
});

init();
