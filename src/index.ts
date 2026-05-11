import { type Puzzle, type GameState, type Category, type WordState, type Difficulty } from './types';
import { generateDailyPuzzle, getAllCategories, validateSolution } from './puzzle-data';
import { selectWord, submitGuess, resetSelection } from './game-engine';
import { shuffleWords, shuffleIndices } from './shuffle';
import { saveGameState, loadGameState, saveLastPlayedDate, isNewDay, clearGameState, saveTheme, loadTheme } from './storage';
import { renderGrid, renderSolvedCategories, renderFeedback, renderControls } from './ui';

// DOM Elements cache
const elements = {
  grid: null as HTMLDivElement | null,
  solvedCategories: null as HTMLDivElement | null,
  feedback: null as HTMLDivElement | null,
  mistakes: null as HTMLSpanElement | null,
  controls: null as HTMLDivElement | null,
  message: null as HTMLParagraphElement | null,
};

// Game state
let currentState: GameState | null = null;
let currentPuzzle: Puzzle | null = null;
let currentSelection: number[] = [];

// Initialize the game
export function initGame(): void {
  const container = document.getElementById('word-grid-container');
  if (!container) {
    console.error('Container element not found');
    return;
  }

  elements.grid = document.createElement('div');
  elements.grid.className = 'grid';
  
  elements.solvedCategories = document.createElement('div');
  elements.solvedCategories.className = 'solved-categories';
  
  elements.feedback = document.createElement('div');
  elements.feedback.className = 'feedback-panel';
  
  elements.mistakes = document.createElement('span');
  elements.mistakes.className = 'mistakes-count';
  
  elements.controls = document.createElement('div');
  elements.controls.className = 'controls';
  
  elements.message = document.createElement('p');
  elements.message.className = 'message';

  elements.feedback.appendChild(elements.message);
  elements.controls.appendChild(elements.mistakes);

  container.appendChild(elements.solvedCategories);
  container.appendChild(elements.grid);
  container.appendChild(elements.feedback);
  container.appendChild(elements.controls);

  setupEventListeners();

  initializeGame();
}

function initializeGame(): void {
  const today = new Date();
  const isDayChange = isNewDay(today);
  
  // Check if there's saved state
  const saved = loadGameState();
  
  if (saved && !isDayChange) {
    // Continue from saved state
    currentState = saved.gameState;
    currentPuzzle = saved.puzzle;
    updateMistakesDisplay();
    renderGrid();
    renderSolvedCategories();
  } else {
    // New puzzle for the day
    clearGameState();
    const puzzle = generateDailyPuzzle(today);
    const wordStates = puzzle.words.map((word, index) => ({
      word,
      index,
      isSelected: false,
      isSolved: false,
    }));
    
    currentState = {
      words: wordStates,
      mistakes: 0,
      solvedCategories: [],
      selectedIndices: [],
    };
    
    currentPuzzle = puzzle;
    saveLastPlayedDate(today);
    renderGrid();
  }
}

function setupEventListeners(): void {
  // Grid word clicks handled inline in renderGrid
  // Add global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      handleShuffle();
    } else if (e.key === 'Enter') {
      handleSubmit();
    }
  });
}

function renderGrid(): void {
  if (!currentState || !currentPuzzle) return;
  
  elements.grid!.innerHTML = '';
  
  currentState.words.forEach((wordState) => {
    const button = document.createElement('button');
    button.className = 'word-button';
    button.textContent = wordState.word;
    button.dataset.index = String(wordState.index);
    
    if (wordState.isSolved) {
      button.classList.add('solved');
      button.classList.add(wordState.solvedCategory?.difficulty || 'yellow');
      button.disabled = true;
    } else if (wordState.isSelected) {
      button.classList.add('selected');
    }
    
    button.addEventListener('click', () => handleWordClick(wordState.index));
    elements.grid!.appendChild(button);
  });
}

function renderSolvedCategories(): void {
  if (!currentState) return;
  
  elements.solvedCategories!.innerHTML = '';
  
  currentState.solvedCategories.forEach((category) => {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = `solved-category ${category.difficulty}`;
    
    const title = document.createElement('h3');
    title.textContent = category.name;
    categoryDiv.appendChild(title);
    
    const words = document.createElement('ul');
    category.words.forEach(word => {
      const li = document.createElement('li');
      li.textContent = word;
      words.appendChild(li);
    });
    categoryDiv.appendChild(words);
    
    elements.solvedCategories!.appendChild(categoryDiv);
  });
}

function updateMistakesDisplay(): void {
  if (!currentState) return;
  
  elements.mistakes!.textContent = `Mistakes: ${currentState.mistakes}/4`;
}

function showMessage(text: string, type: 'success' | 'error' | 'info' = 'info'): void {
  elements.message!.textContent = text;
  elements.message!.className = `message ${type}`;
}

function handleWordClick(index: number): void {
  if (!currentState) return;
  
  // Can't select solved words
  if (currentState.words[index].isSolved) return;
  
  const newState = selectWord(currentState, index);
  currentState = newState;
  renderGrid();
  checkSelectionState();
}

function checkSelectionState(): void {
  if (!currentState) return;
  
  const selectedWords = currentState.words.filter(w => w.isSelected);
  elements.mistakes!.textContent = `Mistakes: ${currentState.mistakes}/4 (${selectedWords.length}/4 selected)`;
}

function handleSubmit(): void {
  if (!currentState || !currentPuzzle) return;
  
  const result = submitGuess(currentState, currentPuzzle);
  
  if (result.type === 'error') {
    showMessage(result.message || '', 'error');
    return;
  }
  
  showMessage(result.message || '', 'success');
  
  if (result.gameState) {
    currentState = result.gameState;
    saveGameState(currentState, currentPuzzle);
    renderGrid();
    renderSolvedCategories();
    updateMistakesDisplay();
    
    if (result.type === 'win') {
      showMessage('🎉 Puzzle solved! All categories found!', 'success');
    } else if (result.type === 'loss') {
      showMessage('Game over! Try again tomorrow.', 'error');
    }
  }
}

function handleShuffle(): void {
  if (!currentState || !currentPuzzle) return;
  
  // Reset selection first
  currentState = resetSelection(currentState);
  
  // Shuffle the words
  const shuffled = shuffleWords(currentState.words);
  const newIndexMap = new Map<number, number>();
  
  shuffled.forEach((wordState, i) => {
    newIndexMap.set(wordState.index, i);
    wordState.index = i;
  });
  
  currentState.words = shuffled;
  
  // Update selected indices
  currentState.selectedIndices = currentState.selectedIndices.map(oldIndex => {
    return newIndexMap.get(oldIndex) ?? oldIndex;
  });
  
  currentState = {
    ...currentState,
    words: shuffled,
    selectedIndices: currentState.selectedIndices,
  };
  
  saveGameState(currentState, currentPuzzle);
  renderGrid();
}

function handleNewGame(): void {
  clearGameState();
  initializeGame();
  showMessage('New game started!', 'info');
}

// Expose public functions for testing or external use
export function getCurrentState(): GameState | null {
  return currentState;
}

export function getPuzzle(): Puzzle | null {
  return currentPuzzle;
}
