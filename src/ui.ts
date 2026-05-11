import type { GameState, WordState, Category, Difficulty } from './types';
import type { Puzzle } from './puzzle-data';

const DIFFICULTY_COLORS = {
  yellow: '#F9C74F',
  green: '#4CAF50',
  blue: '#2196F3',
  purple: '#9C27B0',
};

const DIFFICULTY_BORDER_COLORS = {
  yellow: '#F9C74F',
  green: '#45a049',
  blue: '#1976D2',
  purple: '#7B1FA2',
};

export function renderGrid(
  container: HTMLElement,
  words: WordState[],
  onSelect: (index: number) => void
): void {
  container.innerHTML = '';

  const grid = document.createElement('div');
  grid.className = 'word-grid';
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
  grid.style.gap = '8px';
  grid.style.maxWidth = '600px';
  grid.style.margin = '0 auto';

  words.forEach((wordState, index) => {
    const button = document.createElement('button');
    button.className = 'word-button';
    button.textContent = wordState.word;
    button.style.padding = '12px 8px';
    button.style.fontSize = '14px';
    button.style.fontWeight = '500';
    button.style.border = '2px solid #ddd';
    button.style.borderRadius = '8px';
    button.style.backgroundColor = wordState.isSelected
      ? '#e0e0e0'
      : wordState.isSolved
      ? DIFFICULTY_COLORS[wordState.solvedCategory?.difficulty || 'yellow']
      : '#fff';
    button.style.color = wordState.isSolved ? '#fff' : '#333';
    button.style.cursor = 'pointer';
    button.style.transition = 'all 0.2s ease';

    if (wordState.isSelected) {
      button.style.borderColor = '#2196F3';
      button.style.transform = 'scale(1.05)';
    }

    if (wordState.isSolved) {
      button.style.borderColor = DIFFICULTY_BORDER_COLORS[wordState.solvedCategory?.difficulty || 'yellow'];
      button.style.cursor = 'default';
    }

    button.addEventListener('click', () => onSelect(index));
    grid.appendChild(button);
  });

  container.appendChild(grid);
}

export function renderSolvedCategories(container: HTMLElement, categories: Category[]): void {
  container.innerHTML = '';

  if (categories.length === 0) {
    container.textContent = 'No categories solved yet';
    container.style.color = '#999';
    container.style.textAlign = 'center';
    container.style.padding = '20px';
    return;
  }

  categories.forEach((category, index) => {
    const categoryEl = document.createElement('div');
    categoryEl.className = 'solved-category';
    categoryEl.style.backgroundColor = `${DIFFICULTY_COLORS[category.difficulty]}20`;
    categoryEl.style.border = `2px solid ${DIFFICULTY_COLORS[category.difficulty]}`;
    categoryEl.style.borderRadius = '8px';
    categoryEl.style.padding = '12px';
    categoryEl.style.marginBottom = '8px';

    const title = document.createElement('h3');
    title.textContent = `${index + 1}. ${category.name}`;
    title.style.color = DIFFICULTY_COLORS[category.difficulty];
    title.style.margin = '0 0 8px 0';
    title.style.fontSize = '16px';

    const wordsEl = document.createElement('div');
    wordsEl.style.display = 'flex';
    wordsEl.style.flexWrap = 'wrap';
    wordsEl.style.gap = '4px';
    wordsEl.style.color = '#333';

    category.words.forEach(word => {
      const wordSpan = document.createElement('span');
      wordSpan.textContent = word;
      wordSpan.style.backgroundColor = `${DIFFICULTY_COLORS[category.difficulty]}30`;
      wordSpan.style.padding = '2px 8px';
      wordSpan.style.borderRadius = '4px';
      wordSpan.style.fontSize = '12px';
      wordsEl.appendChild(wordSpan);
    });

    categoryEl.appendChild(title);
    categoryEl.appendChild(wordsEl);
    container.appendChild(categoryEl);
  });
}

export function renderFeedback(container: HTMLElement, message?: string, type?: 'success' | 'error' | 'info'): void {
  container.innerHTML = '';

  if (!message) {
    container.textContent = 'Select 4 words that belong together';
    container.style.color = '#666';
    container.style.fontStyle = 'italic';
    return;
  }

  const messageEl = document.createElement('div');
  messageEl.className = 'feedback-message';
  messageEl.style.padding = '12px 16px';
  messageEl.style.borderRadius = '8px';
  messageEl.style.marginBottom = '16px';
  messageEl.style.textAlign = 'center';
  messageEl.style.fontWeight = '500';

  switch (type) {
    case 'success':
      messageEl.style.backgroundColor = '#E8F5E9';
      messageEl.style.border = '2px solid #4CAF50';
      messageEl.style.color = '#2E7D32';
      break;
    case 'error':
      messageEl.style.backgroundColor = '#FFEBEE';
      messageEl.style.border = '2px solid #F44336';
      messageEl.style.color = '#C62828';
      break;
    case 'info':
      messageEl.style.backgroundColor = '#E3F2FD';
      messageEl.style.border = '2px solid #2196F3';
      messageEl.style.color = '#1565C0';
      break;
    default:
      messageEl.style.backgroundColor = '#FFF3E0';
      messageEl.style.border = '2px solid #FF9800';
      messageEl.style.color = '#EF6C00';
  }

  messageEl.textContent = message;
  container.appendChild(messageEl);
}

export function renderControls(container: HTMLElement, mistakes: number, onShuffle: () => void, onReset: () => void): void {
  container.innerHTML = '';

  const controls = document.createElement('div');
  controls.style.display = 'flex';
  controls.style.flexDirection = 'column';
  controls.style.gap = '16px';
  controls.style.alignItems = 'center';

  const mistakeContainer = document.createElement('div');
  mistakeContainer.style.display = 'flex';
  mistakeContainer.style.gap = '4px';

  for (let i = 0; i < 4; i++) {
    const marker = document.createElement('div');
    marker.style.width = '16px';
    marker.style.height = '16px';
    marker.style.borderRadius = '50%';
    marker.style.backgroundColor = i < mistakes ? '#F44336' : '#ddd';
    marker.style.transition = 'background-color 0.3s ease';
    mistakeContainer.appendChild(marker);
  }

  const mistakeLabel = document.createElement('p');
  mistakeLabel.textContent = `Mistakes: ${mistakes}/4`;
  mistakeLabel.style.margin = '0';
  mistakeLabel.style.fontSize = '14px';
  mistakeLabel.style.color = '#666';

  const buttons = document.createElement('div');
  buttons.style.display = 'flex';
  buttons.style.gap = '16px';

  const shuffleBtn = document.createElement('button');
  shuffleBtn.textContent = 'Shuffle';
  shuffleBtn.style.padding = '10px 20px';
  shuffleBtn.style.fontSize = '14px';
  shuffleBtn.style.fontWeight = '600';
  shuffleBtn.style.border = 'none';
  shuffleBtn.style.borderRadius = '8px';
  shuffleBtn.style.backgroundColor = '#607D8B';
  shuffleBtn.style.color = '#fff';
  shuffleBtn.style.cursor = 'pointer';
  shuffleBtn.style.transition = 'background-color 0.2s ease';

  const resetBtn = document.createElement('button');
  resetBtn.textContent = 'New Game';
  resetBtn.style.padding = '10px 20px';
  resetBtn.style.fontSize = '14px';
  resetBtn.style.fontWeight = '600';
  resetBtn.style.border = 'none';
  resetBtn.style.borderRadius = '8px';
  resetBtn.style.backgroundColor = '#9C27B0';
  resetBtn.style.color = '#fff';
  resetBtn.style.cursor = 'pointer';
  resetBtn.style.transition = 'background-color 0.2s ease';

  shuffleBtn.addEventListener('click', onShuffle);
  resetBtn.addEventListener('click', onReset);

  shuffleBtn.addEventListener('mouseenter', () => {
    shuffleBtn.style.backgroundColor = '#455A64';
  });
  shuffleBtn.addEventListener('mouseleave', () => {
    shuffleBtn.style.backgroundColor = '#607D8B';
  });

  resetBtn.addEventListener('mouseenter', () => {
    resetBtn.style.backgroundColor = '#7B1FA2';
  });
  resetBtn.addEventListener('mouseleave', () => {
    resetBtn.style.backgroundColor = '#9C27B0';
  });

  buttons.appendChild(shuffleBtn);
  buttons.appendChild(resetBtn);

  mistakeContainer.appendChild(mistakeLabel);
  controls.appendChild(mistakeContainer);
  controls.appendChild(buttons);
  container.appendChild(controls);
}

export function setupEventListeners(
  gridContainer: HTMLElement,
  solvedContainer: HTMLElement,
  feedbackContainer: HTMLElement,
  controlsContainer: HTMLElement,
  puzzle: Puzzle,
  gameState: GameState,
  onWordSelect: (index: number) => void,
  onSubmitGuess: () => void,
  onShuffle: () => void,
  onReset: () => void
): void {
  gridContainer.innerHTML = '';
  solvedContainer.innerHTML = '';
  feedbackContainer.innerHTML = '';
  controlsContainer.innerHTML = '';

  renderGrid(gridContainer, gameState.words, onWordSelect);
  renderSolvedCategories(solvedContainer, gameState.solvedCategories);
  renderFeedback(feedbackContainer, 'Select 4 words that belong together', 'info');
  renderControls(controlsContainer, gameState.mistakes, onShuffle, onReset);

  const submitButton = document.createElement('button');
  submitButton.textContent = 'Submit Guess';
  submitButton.style.position = 'fixed';
  submitButton.style.bottom = '20px';
  submitButton.style.left = '50%';
  submitButton.style.transform = 'translateX(-50%)';
  submitButton.style.padding = '14px 32px';
  submitButton.style.fontSize = '16px';
  submitButton.style.fontWeight = '700';
  submitButton.style.border = 'none';
  submitButton.style.borderRadius = '8px';
  submitButton.style.backgroundColor = '#4CAF50';
  submitButton.style.color = '#fff';
  submitButton.style.cursor = 'pointer';
  submitButton.style.transition = 'all 0.2s ease';
  submitButton.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
  submitButton.style.zIndex = '1000';

  submitButton.addEventListener('click', onSubmitGuess);
  submitButton.addEventListener('mouseenter', () => {
    submitButton.style.backgroundColor = '#45a049';
    submitButton.style.transform = 'translateX(-50%) scale(1.05)';
  });
  submitButton.addEventListener('mouseleave', () => {
    submitButton.style.backgroundColor = '#4CAF50';
    submitButton.style.transform = 'translateX(-50%) scale(1)';
  });

  document.body.appendChild(submitButton);
}
