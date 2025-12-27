
import { WordSearchCell, CrosswordInput, PlacedWord, CrosswordCell, CrosswordClue } from '../types';

/**
 * WORD SEARCH LOGIC
 */
export const generateWordSearch = (words: string[], size: number = 10) => {
  const grid: WordSearchCell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ letter: '', isWordPart: false }))
  );

  const sortedWords = [...words].sort((a, b) => b.length - a.length);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;
    const cleanWord = word.toUpperCase().replace(/\s/g, '');

    while (!placed && attempts < 100) {
      const direction = Math.floor(Math.random() * 3); // 0: H, 1: V, 2: D
      const startX = Math.floor(Math.random() * size);
      const startY = Math.floor(Math.random() * size);

      let dx = 0, dy = 0;
      if (direction === 0) dx = 1;
      else if (direction === 1) dy = 1;
      else if (direction === 2) { dx = 1; dy = 1; }

      if (
        startX + dx * (cleanWord.length - 1) < size &&
        startY + dy * (cleanWord.length - 1) < size
      ) {
        let fits = true;
        for (let i = 0; i < cleanWord.length; i++) {
          const char = grid[startY + i * dy][startX + i * dx].letter;
          if (char !== '' && char !== cleanWord[i]) {
            fits = false;
            break;
          }
        }

        if (fits) {
          for (let i = 0; i < cleanWord.length; i++) {
            grid[startY + i * dy][startX + i * dx] = {
              letter: cleanWord[i],
              isWordPart: true,
            };
          }
          placed = true;
        }
      }
      attempts++;
    }
  }

  // Fill empty spaces
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (grid[y][x].letter === '') {
        grid[y][x].letter = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  return grid;
};

/**
 * CROSSWORD LOGIC
 */
export const generateCrossword = (inputs: CrosswordInput[]) => {
  const size = 15; // Standard manageable size for generated crosswords
  const grid: CrosswordCell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ letter: '', isBlack: true }))
  );

  const sortedInputs = [...inputs]
    .filter(i => i.word.length > 0)
    .sort((a, b) => b.word.length - a.word.length);
  
  if (sortedInputs.length === 0) return { grid, clues: [] };

  const placedWords: PlacedWord[] = [];
  let clueCounter = 1;

  // Helper to check if a word can be placed
  const canPlace = (word: string, x: number, y: number, isDown: boolean): boolean => {
    if (isDown) {
      if (y + word.length > size) return false;
      // Check boundaries and surrounding cells for illegit overlaps
      for (let i = -1; i <= word.length; i++) {
        const cy = y + i;
        const cx = x;
        if (cy < 0 || cy >= size) continue;
        
        const cell = grid[cy][cx];
        const letter = word[i] || '';

        // If it's part of the word
        if (i >= 0 && i < word.length) {
          if (cell.letter !== '' && cell.letter !== letter.toUpperCase()) return false;
          // Side collision checks (should not have adjacent letters unless at intersection)
          if (cell.letter === '') {
             if (cx > 0 && grid[cy][cx-1].letter !== '') return false;
             if (cx < size - 1 && grid[cy][cx+1].letter !== '') return false;
          }
        } else {
          // Ends check
          if (cell.letter !== '') return false;
        }
      }
    } else {
      if (x + word.length > size) return false;
      for (let i = -1; i <= word.length; i++) {
        const cy = y;
        const cx = x + i;
        if (cx < 0 || cx >= size) continue;

        const cell = grid[cy][cx];
        const letter = word[i] || '';

        if (i >= 0 && i < word.length) {
          if (cell.letter !== '' && cell.letter !== letter.toUpperCase()) return false;
          if (cell.letter === '') {
             if (cy > 0 && grid[cy-1][cx].letter !== '') return false;
             if (cy < size - 1 && grid[cy+1][cx].letter !== '') return false;
          }
        } else {
          if (cell.letter !== '') return false;
        }
      }
    }
    return true;
  };

  const place = (input: CrosswordInput, x: number, y: number, isDown: boolean, number: number) => {
    const word = input.word.toUpperCase();
    for (let i = 0; i < word.length; i++) {
      const cx = isDown ? x : x + i;
      const cy = isDown ? y + i : y;
      grid[cy][cx] = {
        letter: word[i],
        isBlack: false,
        number: i === 0 ? number : grid[cy][cx].number
      };
    }
    placedWords.push({
      word: input.word,
      hint: input.hint,
      x,
      y,
      direction: isDown ? 'Down' : 'Across',
      number
    });
  };

  // Place first word in middle
  const first = sortedInputs[0];
  const startX = Math.floor((size - first.word.length) / 2);
  const startY = Math.floor(size / 2);
  place(first, startX, startY, false, clueCounter++);

  // Try to place others
  for (let i = 1; i < sortedInputs.length; i++) {
    const current = sortedInputs[i];
    let bestPlacement = null;

    for (const placed of placedWords) {
      for (let j = 0; j < placed.word.length; j++) {
        for (let k = 0; k < current.word.length; k++) {
          if (placed.word[j].toUpperCase() === current.word[k].toUpperCase()) {
            const isDown = placed.direction === 'Across';
            const nx = isDown ? placed.x + j : placed.x - k;
            const ny = isDown ? placed.y - k : placed.y + j;

            if (canPlace(current.word, nx, ny, isDown)) {
              // Check if any word starts at this coordinate to reuse number
              const existingWordAtStart = placedWords.find(pw => pw.x === nx && pw.y === ny);
              const num = existingWordAtStart ? existingWordAtStart.number : clueCounter++;
              bestPlacement = { x: nx, y: ny, isDown, num };
              break;
            }
          }
        }
        if (bestPlacement) break;
      }
      if (bestPlacement) break;
    }

    if (bestPlacement) {
      place(current, bestPlacement.x, bestPlacement.y, bestPlacement.isDown, bestPlacement.num);
    }
  }

  const clues: CrosswordClue[] = placedWords.map(pw => ({
    number: pw.number,
    hint: pw.hint,
    direction: pw.direction
  })).sort((a, b) => a.number - b.number);

  return { grid, clues };
};
