
const emojis = [
    "🍓", "🍋", "🍒", "🍉",
    "🍇", "🍊", "🥝", "🍍"
];

const board = document.getElementById("game-board");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const pairsDisplay = document.getElementById("pairs");
const winMessage = document.getElementById("win-message");

let firstCard = null;
let secondCard = null;
let locked = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let timerInterval = null;
let started = false;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startGame() {
    board.innerHTML = "";

    firstCard = null;
    secondCard = null;
    locked = false;
    moves = 0;
    matchedPairs = 0;
    seconds = 0;
    started = false;

    clearInterval(timerInterval);

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";
    pairsDisplay.textContent = "0 / 8";
    winMessage.classList.add("hidden");

    const cards = shuffle([...emojis, ...emojis]);

    cards.forEach((emoji) => {
        const card = document.createElement("button");

        card.classList.add("card");
        card.textContent = "?";
        card.dataset.emoji = emoji;
        card.setAttribute("aria-label", "Hidden card");

        card.addEventListener("click", () => flipCard(card));

        board.appendChild(card);
    });
}

function startTimer() {
    if (started) return;

    started = true;

    timerInterval = setInterval(() => {
        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");
    }, 1000);
}

function flipCard(card) {
    if (
        locked ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.classList.add("flipped");
    card.textContent = card.dataset.emoji;
    card.setAttribute("aria-label", card.dataset.emoji);

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;
        pairsDisplay.textContent = matchedPairs + " / 8";

        resetTurn();

        if (matchedPairs === 8) {
            clearInterval(timerInterval);
            winMessage.classList.remove("hidden");
        }

    } else {
        locked = true;

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard.setAttribute("aria-label", "Hidden card");
            secondCard.setAttribute("aria-label", "Hidden card");

            resetTurn();
        }, 900);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    locked = false;
}

document.getElementById("restart").addEventListener("click", startGame);

document.getElementById("play-again").addEventListener("click", startGame);

startGame();
