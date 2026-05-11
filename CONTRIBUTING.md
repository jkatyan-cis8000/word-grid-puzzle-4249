# Word Grid Puzzle

A daily word-grouping puzzle game where players deduce hidden categories by grouping 16 words into four sets of four on a 4x4 grid, with color-coded difficulty levels and strict guess limits.

## Game Rules

- The game presents a 4x4 grid of 16 words
- Each day, a new puzzle is generated with different words
- Players must find 4 groups of 4 words that share a common connection
- Categories are color-coded by difficulty: Yellow (Easiest), Green, Blue, Purple (Hardest)
- Players have a maximum of 4 mistakes before the game ends
- Words may appear to fit multiple categories - find the best connection

## Features

- Daily puzzle generation (same puzzle for all players on the same day)
- Color-coded difficulty levels
- Mistake tracking (max 4 mistakes)
- Shuffle functionality to rearrange the grid
- Progress saving (auto-saves current state)
- Theme persistence

## Project Structure

```
src/
├── index.ts      # Main entry point and game initialization
├── types.ts      # Shared TypeScript type definitions
├── puzzle-data.ts # Word pools, categories, and puzzle generation
├── game-engine.ts # Game logic, state management, and validation
├── ui.ts         # UI rendering functions
├── shuffle.ts    # Shuffling algorithms
└── storage.ts    # LocalStorage persistence

public/
├── index.html    # Main HTML file
└── styles.css    # Game styling
```

## Building and Running

1. Install dependencies:
```bash
npm install
```

2. Build the project:
```bash
npm run build
```

3. Run the development server:
```bash
npm start
```

4. Run type checking:
```bash
npm run typecheck
```

## Technical Details

- **Language**: TypeScript
- **Build Tool**: esbuild
- **Storage**: localStorage
- **Date-based Seeding**: Puzzles are generated based on the current date (YYYY-MM-DD)

## License

MIT
