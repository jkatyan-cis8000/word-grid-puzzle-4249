import { type GameState, type Puzzle } from './types';

const STORAGE_KEYS = {
  gameState: 'wordGridGameState',
  lastPlayedDate: 'wordGridLastPlayedDate',
  theme: 'wordGridTheme',
};

export function saveGameState(gameState: GameState, puzzle: Puzzle): void {
  const data = {
    gameState,
    puzzle,
    savedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.gameState, JSON.stringify(data));
}

export function loadGameState(): { gameState: GameState; puzzle: Puzzle } | null {
  const data = localStorage.getItem(STORAGE_KEYS.gameState);
  if (!data) return null;
  
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export function saveLastPlayedDate(date: Date): void {
  localStorage.setItem(STORAGE_KEYS.lastPlayedDate, date.toISOString());
}

export function getLastPlayedDate(): Date | null {
  const data = localStorage.getItem(STORAGE_KEYS.lastPlayedDate);
  if (!data) return null;
  
  try {
    return new Date(data);
  } catch {
    return null;
  }
}

export function clearGameState(): void {
  localStorage.removeItem(STORAGE_KEYS.gameState);
}

export function saveTheme(theme: string): void {
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

export function loadTheme(): string | null {
  return localStorage.getItem(STORAGE_KEYS.theme);
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

export function isNewDay(date: Date): boolean {
  const lastPlayed = getLastPlayedDate();
  if (!lastPlayed) return true;
  return !isSameDay(lastPlayed, date);
}
