export type Difficulty = 'yellow' | 'green' | 'blue' | 'purple';

export interface Category {
  name: string;
  words: string[];
  difficulty: Difficulty;
}

export interface Puzzle {
  id: string;
  words: string[];
  solutions: Category[];
}

export interface WordState {
  word: string;
  index: number;
  isSelected: boolean;
  isSolved: boolean;
  solvedCategory?: Category;
}

export interface GameState {
  words: WordState[];
  mistakes: number;
  solvedCategories: Category[];
  selectedIndices: number[];
}
