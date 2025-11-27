const holes = document.querySelectorAll('.hole');
const scoreBoard = document.querySelector('#score');
const timeLeftDisplay = document.querySelector('#time-left');
const moles = document.querySelectorAll('.mole');
const startButton = document.querySelector('#start-button');

let lastHole;
let timeUp = false;
let score = 0;
let timeLeft = 30;
let timerId;
let moleTimerId;

function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) {
        return randomHole(holes);
    }
    lastHole = hole;
    return hole;
}

function peep() {
    const time = randomTime(400, 1000); // Difficulty adjustment
    const hole = randomHole(holes);
    hole.classList.add('up');

    setTimeout(() => {
        hole.classList.remove('up');
        if (!timeUp) peep();
    }, time);
}

function startGame() {
    if (timerId) clearInterval(timerId);

    scoreBoard.textContent = 0;
    timeLeftDisplay.textContent = 30;
    timeUp = false;
    score = 0;
    timeLeft = 30;

    startButton.disabled = true;
    startButton.textContent = "게임 진행 중...";

    peep();

    timerId = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerId);
            timeUp = true;
            startButton.disabled = false;
            startButton.textContent = "게임 시작!";
            alert('게임 종료! 당신의 점수는 ' + score + '점 입니다.');
        }
    }, 1000);
}

function bonk(e) {
    if (!e.isTrusted) return; // cheater detection

    // Check if the mole is currently up to prevent double scoring on transition
    if (!this.parentNode.classList.contains('up')) return;

    score++;
    this.parentNode.classList.remove('up');
    scoreBoard.textContent = score;
}

moles.forEach(mole => mole.addEventListener('click', bonk));
startButton.addEventListener('click', startGame);
