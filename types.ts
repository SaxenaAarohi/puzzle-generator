
export type Direction = 'H' | 'V' | 'D';

export interface WordSearchCell {
  letter: string;
  isWordPart: boolean;
}

export interface CrosswordCell {
  letter: string;
  number?: number;
  isBlack: boolean;
}

export interface CrosswordInput {
  word: string;
  hint: string;
}

export interface CrosswordClue {
  number: number;
  hint: string;
  direction: 'Across' | 'Down';
}

export interface PlacedWord {
  word: string;
  hint: string;
  x: number;
  y: number;
  direction: 'Across' | 'Down';
  number: number;
}
