
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { PuzzleCard } from './components/PuzzleCard';
import { WordSearch } from './components/WordSearch';
import { Crossword } from './components/Crossword';

type AppMode = 'home' | 'wordsearch' | 'crossword';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('home');

  const renderContent = () => {
    switch (mode) {
      case 'wordsearch':
        return <WordSearch onBack={() => setMode('home')} />;
      case 'crossword':
        return <Crossword onBack={() => setMode('home')} />;
      default:
        return (
          <div className="max-w-6xl mx-auto py-12 px-6">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                Puzzle Creator <span className="text-indigo-600">Pro</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Generate professional, print-ready Word Search and Crossword puzzles in seconds. 
                Perfect for teachers, publishers, and hobbyists.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <PuzzleCard 
                title="Word Search Generator"
                description="Create custom 10x10 word search grids. Auto-fill with random letters and printable word banks."
                icon={<svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>}
                color="bg-indigo-600"
                onClick={() => setMode('wordsearch')}
              />
              <PuzzleCard 
                title="Crossword Generator"
                description="Design complex crossword puzzles with automated intersections, clue numbering, and hints."
                icon={<svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>}
                color="bg-slate-800"
                onClick={() => setMode('crossword')}
              />
            </div>

            <div className="mt-20 text-center text-slate-400 text-sm">
              <p>© 2024 Puzzle Creator Pro. Optimized for A4 Paper standard.</p>
            </div>
          </div>
        );
    }
  };

  return <Layout>{renderContent()}</Layout>;
};

export default App;
