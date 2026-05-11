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

export interface CategoryPool {
  name: string;
  words: string[];
  difficulty: Difficulty;
}

const WORD_POOLS: CategoryPool[] = [
  {
    name: 'Countries with Double Letters',
    words: ['Austria', 'Belgium', 'Finland', 'Switzerland'],
    difficulty: 'yellow'
  },
  {
    name: 'Things with Wheels',
    words: ['Car', 'Bicycle', 'Truck', 'Scooter'],
    difficulty: 'yellow'
  },
  {
    name: 'Breakfast Foods',
    words: ['Oatmeal', 'Pancakes', 'Eggs', 'Bacon'],
    difficulty: 'yellow'
  },
  {
    name: 'Types of Dogs',
    words: ['Labrador', 'Poodle', 'Bulldog', 'Beagle'],
    difficulty: 'yellow'
  },
  {
    name: 'Months with 31 Days',
    words: ['January', 'March', 'May', 'July'],
    difficulty: 'yellow'
  },
  {
    name: 'Types of Pasta',
    words: ['Spaghetti', 'Penne', 'Fettuccine', 'Rigatoni'],
    difficulty: 'green'
  },
  {
    name: 'Kitchen Appliances',
    words: ['Refrigerator', 'Oven', 'Microwave', 'Dishwasher'],
    difficulty: 'green'
  },
  {
    name: 'Outdoor Activities',
    words: ['Hiking', 'Camping', 'Cycling', 'Climbing'],
    difficulty: 'green'
  },
  {
    name: 'Body Parts',
    words: ['Elbow', 'Knee', 'Shoulder', 'Ankle'],
    difficulty: 'green'
  },
  {
    name: 'Weather Phenomena',
    words: ['Thunder', 'Lightning', 'Hurricane', 'Tornado'],
    difficulty: 'green'
  },
  {
    name: 'Musical Instruments',
    words: ['Guitar', 'Piano', 'Violin', 'Flute'],
    difficulty: 'blue'
  },
  {
    name: 'Programming Languages',
    words: ['JavaScript', 'Python', 'Java', 'C++'],
    difficulty: 'blue'
  },
  {
    name: 'Space Objects',
    words: ['Planet', 'Star', 'Galaxy', 'Comet'],
    difficulty: 'blue'
  },
  {
    name: 'Fruits',
    words: ['Apple', 'Banana', 'Orange', 'Grape'],
    difficulty: 'blue'
  },
  {
    name: 'Colors',
    words: ['Crimson', 'Teal', 'Violet', 'Indigo'],
    difficulty: 'blue'
  },
  {
    name: 'Types of Trees',
    words: ['Oak', 'Maple', 'Pine', 'Birch'],
    difficulty: 'purple'
  },
  {
    name: 'States of Matter',
    words: ['Solid', 'Liquid', 'Gas', 'Plasma'],
    difficulty: 'purple'
  },
  {
    name: 'Parts of a House',
    words: ['Roof', 'Wall', 'Window', 'Door'],
    difficulty: 'purple'
  },
  {
    name: 'Musical Terms',
    words: ['Treble', 'Bass', 'Alto', 'Soprano'],
    difficulty: 'purple'
  },
  {
    name: 'Ocean Creatures',
    words: ['Dolphin', 'Shark', 'Whale', 'Octopus'],
    difficulty: 'purple'
  },
  {
    name: 'Countries',
    words: ['Brazil', 'Japan', 'Germany', 'Canada'],
    difficulty: 'yellow'
  },
  {
    name: 'Modes of Transport',
    words: ['Train', 'Bus', 'Plane', 'Boat'],
    difficulty: 'yellow'
  },
  {
    name: 'Seasons',
    words: ['Spring', 'Summer', 'Autumn', 'Winter'],
    difficulty: 'green'
  },
  {
    name: 'Chess Pieces',
    words: ['King', 'Queen', 'Rook', 'Knight'],
    difficulty: 'blue'
  },
  {
    name: 'Card Suits',
    words: ['Hearts', 'Diamonds', 'Spades', 'Clubs'],
    difficulty: 'purple'
  }
];

export function generateDailyPuzzle(date: Date): Puzzle {
  const dateStr = date.toISOString().split('T')[0];
  
  const seed = dateStr.split('-').reduce((acc, part) => acc + parseInt(part), 0);
  
  const shuffledPools = shuffleArray([...WORD_POOLS], seed);
  
  const selectedCategories = shuffledPools.slice(0, 4);
  
  const solutions = selectedCategories.map((cat, index) => ({
    ...cat,
    difficulty: cat.difficulty
  }));
  
  const allWords = solutions.flatMap(cat => cat.words);
  const shuffledWords = shuffleArray(allWords, seed + 1000);
  
  return {
    id: dateStr,
    words: shuffledWords,
    solutions
  };
}

export function getAllCategories(): CategoryPool[] {
  return WORD_POOLS;
}

export function validateSolution(
  selection: string[],
  categories: Category[]
): { isValid: boolean; matchedCategory?: Category } {
  if (selection.length !== 4) {
    return { isValid: false };
  }
  
  for (const category of categories) {
    const categoryWordsSet = new Set(category.words);
    const selectionSet = new Set(selection);
    
    if (selection.length === categoryWordsSet.size) {
      let allMatch = true;
      for (const word of selection) {
        if (!categoryWordsSet.has(word)) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) {
        return { isValid: true, matchedCategory: category };
      }
    }
  }
  
  return { isValid: false };
}

function shuffleArray<T>(array: T[], seed: number): T[] {
  const result = [...array];
  
  let m = result.length;
  while (m) {
    const i = Math.floor((Math.sin(seed++) * 10000)) % m;
    const j = m - 1;
    [result[i], result[j]] = [result[j], result[i]];
    m--;
  }
  
  return result;
}
