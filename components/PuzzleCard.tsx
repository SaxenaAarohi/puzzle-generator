
import React from 'react';

interface PuzzleCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: string;
}

export const PuzzleCard: React.FC<PuzzleCardProps> = ({ title, description, icon, onClick, color }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white p-8 shadow-md transition-all hover:shadow-xl hover:-translate-y-1 border border-slate-100"
    >
      <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl ${color} text-white shadow-lg`}>
        {icon}
      </div>
      <h3 className="mb-2 text-2xl font-bold text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
      <div className="mt-8 flex items-center text-sm font-semibold text-indigo-600 group-hover:underline">
        Get Started
        <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
};
