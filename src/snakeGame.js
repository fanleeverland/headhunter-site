import {
  GRID_WIDTH,
  GRID_HEIGHT,
  createInitialState,
  queueDirection,
  tick,
  togglePause
} from './snakeLogic.js';

const CELL_SIZE = 20;
const TICK_MS = 120;

const boardElement = document.querySelector('[data-board]');
const scoreElement = document.querySelector('[data-score]');
const statusElement = document.querySelector('[data-status]');
const restartButton = document.querySelector('[data-restart]');
const pauseButton = document.querySelector('[data-pause]');

let state = createInitialState();

boardElement.style.gridTemplateColumns = `repeat(${GRID_WIDTH}, ${CELL_SIZE}px)`;
boardElement.style.gridTemplateRows = `repeat(${GRID_HEIGHT}, ${CELL_SIZE}px)`;

const keyToDirection = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right'
};

function render() {
  boardElement.innerHTML = '';

  for (let y = 0; y < GRID_HEIGHT; y += 1) {
    for (let x = 0; x < GRID_WIDTH; x += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';

      if (state.food && state.food.x === x && state.food.y === y) {
        cell.classList.add('food');
      }

      if (state.snake.some((segment) => segment.x === x && segment.y === y)) {
        cell.classList.add('snake');
      }

      if (state.snake[0].x === x && state.snake[0].y === y) {
        cell.classList.add('head');
      }

      boardElement.appendChild(cell);
    }
  }

  scoreElement.textContent = String(state.score);

  if (state.isGameOver) {
    statusElement.textContent = 'Game over';
  } else if (state.isPaused) {
    statusElement.textContent = 'Paused';
  } else {
    statusElement.textContent = 'Running';
  }

  pauseButton.textContent = state.isPaused ? 'Resume' : 'Pause';
}

function step() {
  state = tick(state);
  render();
}

setInterval(step, TICK_MS);

window.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    state = togglePause(state);
    render();
    return;
  }

  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  const direction = keyToDirection[key];

  if (direction) {
    state = queueDirection(state, direction);
  }
});

restartButton.addEventListener('click', () => {
  state = createInitialState();
  render();
});

pauseButton.addEventListener('click', () => {
  state = togglePause(state);
  render();
});

document.querySelectorAll('[data-direction]').forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.getAttribute('data-direction');
    state = queueDirection(state, direction);
  });
});

render();
