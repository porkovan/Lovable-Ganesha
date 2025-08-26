import React, { useState, FormEvent, useEffect, useRef } from 'react';
import { LockClosedIcon } from './icons';

interface PasswordPromptProps {
  onSubmit: (password: string) => void;
  onClose: () => void;
  error: string | null;
}

export const PasswordPrompt: React.FC<PasswordPromptProps> = ({ onSubmit, onClose, error }) => {
  const [password, setPassword] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus the input field when the modal opens
    inputRef.current?.focus();
  }, []);
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(password);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeInUp" style={{animationDuration: '0.3s'}}>
      <div 
        className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30 space-y-6 w-full max-w-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="password-prompt-title"
      >
        <div className="text-center">
            <div className="inline-block p-3 bg-orange-100 rounded-full">
                <LockClosedIcon className="w-8 h-8 text-orange-500" />
            </div>
            <h2 id="password-prompt-title" className="font-display text-2xl font-bold text-orange-600 mt-2">
                Admin Access
            </h2>
            <p className="text-slate-600 mt-1">Please enter the password to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password-input" className="sr-only">Password</label>
            <input
              ref={inputRef}
              id="password-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 bg-white/80 border-2 border-orange-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-colors duration-300 placeholder-slate-400 text-center"
            />
          </div>
          
          {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-center text-sm">{error}</p>}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full px-6 py-3 font-bold text-slate-700 bg-slate-200 rounded-full shadow-md hover:bg-slate-300 transform hover:scale-105 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!password}
              className="w-full px-6 py-3 font-bold text-white bg-orange-500 rounded-full shadow-lg hover:bg-orange-600 disabled:bg-slate-300 transform hover:scale-105 transition-all duration-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
