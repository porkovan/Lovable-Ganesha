
import React from 'react';

export const LoadingScreen: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-orange-50/80 backdrop-blur-sm flex flex-col items-center justify-center z-50 animate-fade-in">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-orange-200 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-orange-500 rounded-full animate-spin"></div>
        {/* Simple Diya SVG */}
        <svg viewBox="0 0 100 100" className="absolute w-12 h-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-500">
            <path d="M10 80 Q 50 40 90 80 C 70 95 30 95 10 80 Z" fill="currentColor" />
            <path d="M45 45 Q 50 20 55 45 A 10 10 0 0 1 45 45" fill="#FFC300" />
        </svg>
      </div>
      <p className="mt-6 text-xl font-semibold text-orange-800 animate-pulse text-center px-4">
        {message}
      </p>
    </div>
  );
};
