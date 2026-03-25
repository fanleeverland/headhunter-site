# headhunter-site

Minimal Snake game implementation.

## Run

1. Start a static server from the repo root:
   - `python3 -m http.server 8000`
2. Open `http://localhost:8000`.

## Test

- `npm test`

## Manual verification checklist

- Keyboard controls work: Arrow keys and WASD change direction.
- Score increments by 1 when the snake eats food.
- Snake grows by one segment after eating food.
- Game ends when the snake hits a boundary or itself.
- Restart resets score and snake state.
- Pause/Resume works through button and Space key.
