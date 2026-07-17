const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector(".reset");
const newGameBtn = document.querySelector(".newGame");
const msgContainer = document.querySelector(".msgContainer");
const winnerText = document.querySelector(".winnerName");

const playerScoreEl = document.getElementById("playerScore");
const aiScoreEl = document.getElementById("aiScore");

let playerScore = 0;
let aiScore = 0;

let turnO = true; // player always O
let count = 0;

const patterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// PLAYER MOVE
boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (!turnO || box.innerText !== "") return;

    box.innerText = "O";
    box.style.color = "red";
    box.disabled = true;

    count++;
    turnO = false;

    if (!checkWinner()) {
      setTimeout(aiMove, 500); // AI delay
    }
  });
});

// AI MOVE (simple random AI)
function aiMove() {
  let emptyBoxes = [];

  boxes.forEach((box, index) => {
    if (box.innerText === "") {
      emptyBoxes.push(index);
    }
  });

  if (emptyBoxes.length === 0) return;

  let randomIndex = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
  let box = boxes[randomIndex];

  box.innerText = "X";
  box.style.color = "black";
  box.disabled = true;

  count++;
  turnO = true;

  checkWinner();
}

// CHECK WINNER
function checkWinner() {
  for (let pattern of patterns) {
    let [a, b, c] = pattern;

    if (
      boxes[a].innerText &&
      boxes[a].innerText === boxes[b].innerText &&
      boxes[b].innerText === boxes[c].innerText
    ) {
      showWinner(boxes[a].innerText);
      return true;
    }
  }

  if (count === 9) {
    showDraw();
    return true;
  }

  return false;
}

// SHOW WINNER
function showWinner(winner) {
  winnerText.innerText = winner;
  msgContainer.classList.remove("hide");
  disableBoxes();

  if (winner === "O") {
    playerScore++;
    playerScoreEl.innerText = playerScore;
  } else {
    aiScore++;
    aiScoreEl.innerText = aiScore;
  }
}

// DRAW
function showDraw() {
  winnerText.innerText = "Draw";
  msgContainer.classList.remove("hide");
}

// DISABLE
function disableBoxes() {
  boxes.forEach(box => box.disabled = true);
}

// ENABLE
function enableBoxes() {
  boxes.forEach(box => {
    box.innerText = "";
    box.disabled = false;
  });
  count = 0;
}

// RESET
function resetGame() {
  turnO = true;
  enableBoxes();
}

// NEW GAME
function newGame() {
  resetGame();
  msgContainer.classList.add("hide");
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", newGame);