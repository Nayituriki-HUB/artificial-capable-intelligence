
import React from 'react';
import { BrainCircuitIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="p-4 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm z-10 flex items-center space-x-3 shadow-lg">
      <BrainCircuitIcon className="w-8 h-8 text-indigo-400" />
      <div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
          Artificial Capable Intelligence
        </h1>
        <p className="text-xs text-slate-400">Your Adaptive Problem-Solving Partner</p>
      </div>
    </header>
  );
};
