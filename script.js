'use strict';
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const diceImage = document.querySelector('.dice');
const newGameButton = document.querySelector('.btn--new');
const rollDiceButton = document.querySelector('.btn--roll');
const holdButton = document.querySelector('.btn--hold');
score0El.textContent = 0;
score1El.textContent = 0;
diceImage.classList.add('hidden');

let currentScore = 0;
let activePlayer = 0;
let finalScore = [0, 0];
let playing = true;

rollDiceButton.addEventListener('click', function () {
    if (playing) {
        //generating a random dice roll
        const dice = Math.trunc(Math.random() * 6) + 1;
        console.log(dice);
        //display dice
        diceImage.classList.remove('hidden');
        diceImage.src = `dice-${dice}.png`;
        //check for 1 and if true then pass to next player
        if (dice != 1) {
            currentScore += dice;
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;
        } else {
            document.getElementById(`current--${activePlayer}`).textContent = 0;
            if (activePlayer === 0) {
                activePlayer = 1;
            } else {
                activePlayer = 0;
            }
            currentScore = 0;
            player0El.classList.toggle('player--active');
            player1El.classList.toggle('player--active');
        }
    }
})

holdButton.addEventListener('click', function () {
    if (playing) {
        //add current score to total score
        finalScore[activePlayer] += currentScore;
        console.log(finalScore[activePlayer]);
        document.getElementById(`score--${activePlayer}`).textContent = finalScore[activePlayer];
        //check if total score>=100,then finish\
        if (finalScore[activePlayer] >= 20) {
            playing = false;
            diceImage.classList.add('hidden');
            console.log(`player wins`);
            document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
            // document.querySelector(`.player--${activePlayer}`).classList.add('name');
            document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
        } else {
            document.getElementById(`current--${activePlayer}`).textContent = 0;
            if (activePlayer === 0) {
                activePlayer = 1;
            } else {
                activePlayer = 0;
            }
            currentScore = 0;
            player0El.classList.toggle('player--active');
            player1El.classList.toggle('player--active');
        }
    }

})

newGameButton.addEventListener('click',function(){
    document.querySelector(`.player--${activePlayer}`).classList.remove('player--winner');
    activePlayer=0;
    document.querySelector(`.player--${activePlayer}`).classList.add('player--active');
    score0El.textContent=0;
    score1El.textContent=0;
    document.getElementById('current--0').textContent = 0;
    document.getElementById('current--1').textContent = 0;
    playing=true;
    currentScore=0;
    finalScore=[0,0];
    diceImage.classList.remove('hidden');
})