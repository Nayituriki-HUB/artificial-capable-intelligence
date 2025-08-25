
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center ring-1 ring-slate-600 p-1.5">
       <div className="w-full h-full border-2 border-t-indigo-400 border-r-indigo-400 border-b-slate-600 border-l-slate-600 rounded-full animate-spin"></div>
    </div>
  );
};
