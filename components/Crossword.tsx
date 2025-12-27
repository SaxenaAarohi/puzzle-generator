
import React, { useState } from 'react';
import { Button } from './Button';
import { generateCrossword } from '../utils/puzzleLogic';
import { CrosswordCell, CrosswordInput, CrosswordClue } from '../types';

interface CrosswordProps {
  onBack: () => void;
}

export const Crossword: React.FC<CrosswordProps> = ({ onBack }) => {
  const [inputs, setInputs] = useState<CrosswordInput[]>([
    { word: '', hint: '' }
  ]);
  const [result, setResult] = useState<{ grid: CrosswordCell[][], clues: CrosswordClue[] } | null>(null);

  const addInput = () => {
    setInputs([...inputs, { word: '', hint: '' }]);
  };

  const removeInput = (index: number) => {
    if (inputs.length > 1) {
      setInputs(inputs.filter((_, i) => i !== index));
    }
  };

  const updateInput = (index: number, field: keyof CrosswordInput, value: string) => {
    const next = [...inputs];
    next[index][field] = value.replace(/[^a-zA-Z\s]/g, '');
    setInputs(next);
  };

  const generate = () => {
    const validInputs = inputs.filter(i => i.word.length > 0 && i.hint.length > 0);
    if (validInputs.length > 0) {
      setResult(generateCrossword(validInputs));
    }
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto p-6 min-h-screen">
      <div className="no-print mb-8">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={onBack}>
            ← Back to Home
          </Button>
          <h2 className="text-2xl font-bold text-slate-900">Crossword Creator</h2>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={generate}>
              Generate Puzzle
            </Button>
            {result && (
              <Button onClick={handleDownload} variant="primary">
                Download PDF (A4)
              </Button>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
          <p className="text-sm text-slate-500 mb-4">Provide pairs of words and hints. The generator will try its best to intersect them into a grid.</p>
          <div className="space-y-3">
            {inputs.map((input, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <input 
                  type="text" 
                  value={input.word}
                  onChange={(e) => updateInput(idx, 'word', e.target.value)}
                  placeholder="Word"
                  className="w-40 rounded-lg border-slate-300 focus:ring-slate-500 focus:border-slate-500 text-slate-900 uppercase font-mono text-sm"
                />
                <input 
                  type="text" 
                  value={input.hint}
                  onChange={(e) => updateInput(idx, 'hint', e.target.value)}
                  placeholder="The clue for this word..."
                  className="flex-1 rounded-lg border-slate-300 focus:ring-slate-500 focus:border-slate-500 text-slate-900 text-sm"
                />
                <button 
                  onClick={() => removeInput(idx)}
                  className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={addInput} className="mt-4">
            + Add Word Pair
          </Button>
        </div>
      </div>

      {result && (
        <div className="print-area bg-white mx-auto shadow-2xl p-12 rounded-sm border border-slate-100">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight uppercase mb-2">Crossword Puzzle</h1>
            <div className="h-1 w-32 bg-slate-900 mx-auto rounded-full"></div>
          </div>

          <div className="flex justify-center mb-12">
            <div className="inline-grid grid-cols-[repeat(15,minmax(0,1fr))] bg-transparent">
              {result.grid.map((row, y) => (
                row.map((cell, x) => (
                  <div 
                    key={`${x}-${y}`} 
                    className={`relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center ${
                      cell.isBlack 
                        ? 'bg-transparent border-none' 
                        : 'bg-white border border-slate-900'
                    }`}
                  >
                    {!cell.isBlack && cell.number && (
                      <span className="absolute top-0.5 left-0.5 text-[8px] md:text-[10px] font-bold leading-none text-slate-900">
                        {cell.number}
                      </span>
                    )}
                  </div>
                ))
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 border-t border-slate-200 pt-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900 border-b-2 border-slate-900 pb-1 mb-4 uppercase">Across</h3>
              <ul className="space-y-2 text-sm">
                {result.clues.filter(c => c.direction === 'Across').map((clue, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold min-w-[20px]">{clue.number}.</span>
                    <span className="text-slate-700">{clue.hint}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 border-b-2 border-slate-900 pb-1 mb-4 uppercase">Down</h3>
              <ul className="space-y-2 text-sm">
                {result.clues.filter(c => c.direction === 'Down').map((clue, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold min-w-[20px]">{clue.number}.</span>
                    <span className="text-slate-700">{clue.hint}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-16 text-center text-slate-400 text-xs italic">
            Puzzle generated by Puzzle Creator Pro
          </div>
        </div>
      )}
    </div>
  );
};
