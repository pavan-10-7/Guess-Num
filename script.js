let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;


const message = document.getElementById('message');
const numberBox = document.getElementById('number-box');
const scoreEl = document.getElementById('score');
const highscoreEl = document.getElementById('highscore');
const title = document.getElementById('title');


function setMessage(msg) {
message.textContent = msg;
}


document.getElementById('check').addEventListener('click', function () {
const guess = Number(document.getElementById('guess-input').value);


if (!guess) {
setMessage('⛔ No number!');
return;
}


if (guess === secretNumber) {
setMessage('Correct!');
title.textContent = 'Correct!';
document.body.classList.add('green-bg');
numberBox.textContent = '✓';


if (score > highscore) {
highscore = score;
highscoreEl.textContent = highscore;
}
} else {
if (score > 1) {
setMessage(guess > secretNumber ? 'Too high!' : 'Too low!');
score--;
scoreEl.textContent = score;
} else {
setMessage('You lost the game!');
scoreEl.textContent = 0;
}
}
});


document.getElementById('again').addEventListener('click', function () {
score = 20;
secretNumber = Math.trunc(Math.random() * 20) + 1;


setMessage('Start guessing...');
document.body.classList.remove('green-bg');
numberBox.textContent = '?';
title.textContent = 'Guess My Number!';
scoreEl.textContent = score;
document.getElementById('guess-input').value = '';
});