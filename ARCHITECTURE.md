# Word Grid Puzzle Game - Architecture

## Overview
A daily word-grouping puzzle game where players deduce hidden categories by grouping 16 words into four sets of four on a 4x4 grid. Each correct group is revealed with a category name and color-coded difficulty (yellow, green, blue, purple). Players have 4 mistake allowed.

---

## Modules

### 1. `puzzle-data.ts` (Words, Categories, Daily Generation)
**Responsibilities:**
- Store word pools for different difficulty levels
- Define category templates with 4 sets of 4 words each
- Generate valid daily puzzles with exactly one correct solution
- Implement daily puzzle seeding based on date

**Interfaces:**
```typescript
interface Category {
  name: string;
  words: string[];
  difficulty: 'yellow' | 'green' | 'blue' | 'purple';
}

interface Puzzle {
  id: string; // YYYY-MM-DD format
  words: string[]; // 16 words shuffled
  solutions: Category[]; // 4 categories
}
```

**Exposed Functions:**
- `generateDailyPuzzle(date: Date): Puzzle`
- `getAllCategories(): Category[]`
- `validateSolution(selection: string[], categories: Category[]): boolean`

---

### 2. `game-engine.ts` (Core Game Logic)
**Responsibilities:**
- Track selected words (up to 4)
- Validate guesses against category definitions
- Track mistake count (max 4)
- Manage solved categories
- Determine win/loss conditions
- Handle word removal after correct group

**State Interface:**
```typescript
interface GameState {
  words: WordState[]; // 16 words with selection/solved status
  mistakes: number;
  solvedCategories: Category[];
  selectedIndices: number[];
}
```

**Exposed Functions:**
- `selectWord(state: GameState, index: number): GameState`
- `submitGuess(state: GameState): { type: 'correct' | 'incorrect' | 'error' | 'win' | 'loss', ... }`
- `resetSelection(state: GameState): GameState`

---

### 3. `ui.ts` (User Interface)
**Responsibilities:**
- Render 4x4 word grid
- Display difficulty colors (yellow/green/blue/purple)
- Show solved categories with their names
- Display current selection with highlight
- Show mistake counter and remaining attempts
- Provide feedback messages

**Components:**
- `WordGrid`: 4x4 grid of word buttons
- `CategoryDisplay`: List of solved categories with colors
- `FeedbackPanel`: Messages for correct/incorrect guesses
- `Controls`: Shuffle button, new game button

**Events:**
- `onWordSelect(index: number)`
- `onSubmitGuess()`
- `onShuffle()`

---

### 4. `shuffle.ts` (Shuffle Functionality)
**Responsibilities:**
- Shuffle words while preserving puzzle structure
- Ensure shuffled puzzle remains solvable
- Maintain solved state after shuffling

**Exposed Functions:**
- `shufflePuzzle(puzzle: Puzzle): Puzzle`

---

### 5. `storage.ts` (Persistence)
**Responsibilities:**
- Save/load game state to localStorage
- Track today's puzzle ID
- Restore progress on page reload

**Exposed Functions:**
- `saveGameState(state: GameState): void`
- `loadGameState(): GameState | null`
- `getTodayPuzzleId(): string`

---

## File Structure
```
src/
├── puzzle-data.ts      # Word pools, categories, daily generation
├── game-engine.ts      # Core game logic and state management
├── ui.ts               # UI rendering and event handling
├── shuffle.ts          # Shuffle functionality
├── storage.ts          # localStorage persistence
├── index.ts            # Main entry point
└── types.ts            # Shared TypeScript types

public/
└── index.html          # HTML entry point
```

---

## Interaction Flow
1. **Daily Puzzle**: `puzzle-data.ts` generates puzzle based on date
2. **Game Loop**:
   - User selects words → `ui.ts` → `game-engine.ts`
   - Submit guess → `game-engine.ts` validates → returns result
   - Update state and UI feedback
3. **Shuffle**: `shuffle.ts` reorders words → update `ui.ts`
4. **Persistence**: `storage.ts` saves state after each action

---

## Key Constraints
- Exactly one correct solution exists per puzzle
- Words may appear to fit multiple categories (distractors)
- 4 mistakes max before game over
- 4 color-coded difficulty levels for revealed categories
- Daily puzzle with same words for all players on same day
