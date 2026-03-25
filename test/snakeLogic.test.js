import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  queueDirection,
  tick,
  spawnFood,
  GRID_WIDTH,
  GRID_HEIGHT
} from '../src/snakeLogic.js';

test('tick moves snake in current direction', () => {
  const state = createInitialState(() => 0);
  const next = tick(state, () => 0);

  assert.deepEqual(next.snake[0], { x: 11, y: 10 });
  assert.equal(next.score, 0);
});

test('snake grows and increments score when food is eaten', () => {
  const state = {
    ...createInitialState(),
    food: { x: 11, y: 10 }
  };

  const next = tick(state, () => 0);

  assert.equal(next.snake.length, state.snake.length + 1);
  assert.equal(next.score, 1);
  assert.notDeepEqual(next.food, { x: 11, y: 10 });
});

test('wall collision ends game', () => {
  const state = {
    ...createInitialState(),
    snake: [{ x: GRID_WIDTH - 1, y: 0 }],
    direction: 'right',
    queuedDirection: 'right'
  };

  const next = tick(state);

  assert.equal(next.isGameOver, true);
});

test('cannot reverse direction directly', () => {
  const state = createInitialState();
  const next = queueDirection(state, 'left');

  assert.equal(next.queuedDirection, 'right');
});

test('spawnFood never returns occupied snake cell', () => {
  const snake = [];
  for (let y = 0; y < GRID_HEIGHT; y += 1) {
    for (let x = 0; x < GRID_WIDTH; x += 1) {
      if (!(x === 0 && y === 0)) {
        snake.push({ x, y });
      }
    }
  }

  const food = spawnFood(snake, () => 0);
  assert.deepEqual(food, { x: 0, y: 0 });
});
