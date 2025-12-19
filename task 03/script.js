const X_CLASS = 'x';
const O_CLASS = 'o';

const cells = document.querySelectorAll('[data-cell]');
const winnerMessage = document.getElementById('winner-message');
const restartBtn = document.getElementById('restartBtn');

let isXturn = true;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8], // Rows
  [0,3,6], [1,4,7], [2,5,8], // Columns
  [0,4,8], [2,4,6]           // Diagonals
];

function startGame() {
  isXturn = true;
  winnerMessage.textContent = '';
  winnerMessage.classList.add('hidden');

  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell'; // reset all classes
    cell.removeEventListener('click', handleClick);
    cell.addEventListener('click', handleClick, { once: true });
  });
}

function handleClick(e) {
  const cell = e.target;
  const currentPlayer = isXturn ? 'X' : 'O';
  placeMark(cell, currentPlayer);

  if (checkWin(currentPlayer)) {
    endGame(`${currentPlayer} wins!`, currentPlayer);
  } else if (isDraw()) {
    endGame("It's a draw!");
  } else {
    isXturn = !isXturn;
  }
}

function placeMark(cell, player) {
  cell.textContent = player;
  cell.classList.add(player === 'X' ? X_CLASS : O_CLASS, 'taken');
}

function checkWin(player) {
  const classCheck = player === 'X' ? X_CLASS : O_CLASS;

  return winningCombos.some(combo =>
    combo.every(i => cells[i].classList.contains(classCheck))
  );
}

function isDraw() {
  return [...cells].every(cell => cell.textContent !== '');
}

function endGame(message, player = null) {
  winnerMessage.textContent = message;
  winnerMessage.classList.remove('hidden');

  cells.forEach(cell => cell.removeEventListener('click', handleClick));

  if (player) {
    const classCheck = player === 'X' ? X_CLASS : O_CLASS;
    winningCombos.forEach(combo => {
      if (combo.every(i => cells[i].classList.contains(classCheck))) {
        combo.forEach(i => cells[i].classList.add('win'));
      }
    });
  }
}

restartBtn.addEventListener('click', startGame);

startGame();