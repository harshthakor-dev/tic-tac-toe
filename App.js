const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newGameBtn = document.querySelector("#new-btn");
const playAgainBtn = document.querySelector("#play-again-btn");

const msgContainer = document.querySelector("#msg-container");
const msg = document.querySelector("#msg");

const turnIndicator = document.querySelector("#turn-indicator");
const turnText = document.querySelector("#turn-text");

const scoreX = document.querySelector("#score-x");
const scoreO = document.querySelector("#score-o");
const scoreDraw = document.querySelector("#score-draw");

let turnO = true;
let moveCount = 0;

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function updateTurnUI() {
    const player = turnO ? "O" : "X";

    turnText.innerText = player;
    turnIndicator.className =
        `turn-indicator turn-${player.toLowerCase()}`;
}

function updateScoreUI() {
    scoreX.innerText = scores.X;
    scoreO.innerText = scores.O;
    scoreDraw.innerText = scores.draw;
}

function disableBoxes() {
    boxes.forEach(box => box.disabled = true);
}

function enableBoxes() {
    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
        box.className = "box";
    });
}

function showWinner(winner) {
    scores[winner]++;
    updateScoreUI();

    msg.innerText = `${winner} Wins!`;

    if (winner === "X") {
        msg.className = "win-x";
    } else {
        msg.className = "win-o";
    }

    msgContainer.classList.remove("hide");

    disableBoxes();
}

function showDraw() {
    scores.draw++;
    updateScoreUI();

    msg.innerText = "It's a Draw!";
    msg.className = "draw";

    msgContainer.classList.remove("hide");

    disableBoxes();
}

function checkWinner() {

    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {

            pattern.forEach(index => {
                boxes[index].classList.add(
                    `winner-${pos1.toLowerCase()}`
                );
            });

            showWinner(pos1);
            return;
        }
    }

    if (moveCount === 9) {
        showDraw();
    }
}

boxes.forEach(box => {

    box.addEventListener("click", () => {

        let player = turnO ? "O" : "X";

        box.innerText = player;
        box.disabled = true;

        box.classList.add(
            `mark-${player.toLowerCase()}`
        );

        moveCount++;

        turnO = !turnO;

        updateTurnUI();

        checkWinner();
    });

});

function newGame() {

    turnO = true;
    moveCount = 0;

    enableBoxes();

    msgContainer.classList.add("hide");

    updateTurnUI();
}

function resetGame() {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScoreUI();

    newGame();
}

newGameBtn.addEventListener("click", newGame);
resetBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", newGame);

updateTurnUI();