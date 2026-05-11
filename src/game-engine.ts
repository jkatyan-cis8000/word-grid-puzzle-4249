import { type Puzzle, type Category, type WordState, type Difficulty } from './types';

export interface GameState {
  words: WordState[];
  mistakes: number;
  solvedCategories: Category[];
  selectedIndices: number[];
}

export function selectWord(state: GameState, index: number): GameState {
  const selectedIndicesSet = new Set(state.selectedIndices);
  
  if (selectedIndicesSet.has(index)) {
    selectedIndicesSet.delete(index);
  } else {
    if (selectedIndicesSet.size < 4) {
      selectedIndicesSet.add(index);
    }
  }
  
  const newSelectedIndices = Array.from(selectedIndicesSet);
  
  const newWords = state.words.map((wordState, i) => ({
    ...wordState,
    isSelected: newSelectedIndices.includes(i),
  }));
  
  return {
    ...state,
    words: newWords,
    selectedIndices: newSelectedIndices,
  };
}

export function submitGuess(state: GameState, puzzle: Puzzle): {
  type: 'correct' | 'incorrect' | 'error' | 'win' | 'loss';
  message?: string;
  gameState?: GameState;
} {
  const { selectedIndices, mistakes, solvedCategories } = state;
  
  if (selectedIndices.length === 0) {
    return { type: 'error', message: 'Select words to submit' };
  }
  
  if (selectedIndices.length !== 4) {
    return { type: 'error', message: 'Select exactly 4 words' };
  }
  
  const selectedWords = selectedIndices.map(i => state.words[i].word);
  
  const isCorrect = puzzle.solutions.some(solution => {
    const solutionWords = new Set(solution.words);
    return selectedWords.every(word => solutionWords.has(word));
  });
  
  if (isCorrect) {
    const selectedIndicesSet = new Set(selectedIndices);
    const solvedCategory = puzzle.solutions.find(solution => {
      const solutionWords = new Set(solution.words);
      return selectedWords.every(word => solutionWords.has(word));
    });
    
    const newWords = state.words.map((wordState, i) => ({
      ...wordState,
      isSolved: selectedIndicesSet.has(i),
      solvedCategory: solvedCategory,
      isSelected: false,
    }));
    
    const newSolvedCategories = solvedCategory 
      ? [...solvedCategories, solvedCategory]
      : solvedCategories;
    
    const isWin = newSolvedCategories.length === 4;
    
    const newGameState: GameState = {
      words: newWords,
      mistakes: state.mistakes,
      solvedCategories: newSolvedCategories,
      selectedIndices: [],
    };
    
    return {
      type: isWin ? 'win' : 'correct',
      message: isWin 
        ? 'Puzzle solved!' 
        : `${solvedCategory!.name} - ${solvedCategory!.difficulty}!`,
      gameState: newGameState,
    };
  }
  
  const newMistakes = mistakes + 1;
  
  const newWords = state.words.map(wordState => ({
    ...wordState,
    isSelected: false,
  }));
  
  const isLoss = newMistakes >= 5;
  
  const newGameState: GameState = {
    words: newWords,
    mistakes: newMistakes,
    solvedCategories: solvedCategories,
    selectedIndices: [],
  };
  
  return {
    type: isLoss ? 'loss' : 'incorrect',
    message: isLoss 
      ? 'Game over! 5 mistakes reached.' 
      : 'Not a valid group. Try again.',
    gameState: newGameState,
  };
}

export function resetSelection(state: GameState): GameState {
  const newWords = state.words.map(wordState => ({
    ...wordState,
    isSelected: false,
  }));
  
  return {
    ...state,
    words: newWords,
    selectedIndices: [],
  };
}
