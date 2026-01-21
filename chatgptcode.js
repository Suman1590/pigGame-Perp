////////////////////////////////////////////////////////----Code from chat gpt

/* 
/* 
========================================
SELECTING DOM ELEMENTS
========================================
These variables store references to HTML elements.
We select them ONCE and reuse them everywhere.
*/

// Player containers
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

// Total score elements
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');

// Current score elements
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

// Dice image
const diceEl = document.querySelector('.dice');

// Buttons
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

/*
========================================
GAME STATE VARIABLES
========================================
These variables represent the CURRENT STATE of the game.
They must be GLOBAL so all functions can access them.
*/

let scores; // Array holding total scores of both players
let currentScore; // Score accumulated in the current turn
let activePlayer; // Which player is active (0 or 1)
let playing; // Boolean: is the game still running?

/*
========================================
INITIALIZATION FUNCTION
========================================
This function sets (or resets) the game to its starting state.
It is called:
- Once when the page loads
- Again when the "New Game" button is clicked
*/

const init = function () {
  // Reset game state
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  // Reset UI scores
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  // Hide dice at start
  diceEl.classList.add('hidden');

  // Remove winner styles
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');

  // Set Player 0 as active
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};

// Start the game immediately
init();

/*
========================================
SWITCH PLAYER FUNCTION
========================================
This function:
- Resets the current score display
- Switches active player
- Toggles active player UI
*/

const switchPlayer = function () {
  // Reset current score on UI
  document.getElementById(`current--${activePlayer}`).textContent = 0;

  // Reset current score variable
  currentScore = 0;

  // Switch active player (0 → 1 or 1 → 0)
  activePlayer = activePlayer === 0 ? 1 : 0;

  // Toggle active class on player panels
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

/*
========================================
ROLL DICE BUTTON LOGIC
========================================
Triggered when user clicks "Roll Dice"
*/

btnRoll.addEventListener('click', function () {
  // Only allow actions if game is still playing
  if (playing) {
    // 1. Generate random dice number (1–6)
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 2. Show dice and update image
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    // 3. If dice is NOT 1, add to current score
    if (dice !== 1) {
      currentScore += dice;

      // Update current score UI
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      // If dice is 1, lose current score and switch player
      switchPlayer();
    }
  }
});

/*
========================================
HOLD BUTTON LOGIC
========================================
Triggered when user clicks "Hold"
*/

btnHold.addEventListener('click', function () {
  if (playing) {
    // 1. Add current score to active player's total score
    scores[activePlayer] += currentScore;

    // Update total score UI
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    // 2. Check if player has won (score >= 20)
    if (scores[activePlayer] >= 20) {
      // End the game
      playing = false;

      // Hide dice
      diceEl.classList.add('hidden');

      // Remove active class from both players
      player0El.classList.remove('player--active');
      player1El.classList.remove('player--active');

      // Add winner class to active player
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
    } else {
      // If no win, switch player
      switchPlayer();
    }
  }
});

/*
========================================
NEW GAME BUTTON
========================================
Resets the entire game
*/

btnNew.addEventListener('click', init);
