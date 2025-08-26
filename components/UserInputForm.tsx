import React from 'react';
import type { TemplateStyle } from '../types';
import { StyleSelector } from './StyleSelector';
import { UserIcon } from './icons';

interface UserInputFormProps {
  name: string;
  setName: (name: string) => void;
  selectedStyle: TemplateStyle | null;
  setSelectedStyle: (style: TemplateStyle) => void;
  onGenerate: () => void;
  error: string | null;
}

export const UserInputForm: React.FC<UserInputFormProps> = ({
  name,
  setName,
  selectedStyle,
  setSelectedStyle,
  onGenerate,
  error,
}) => {
  const isFormValid = name.trim() !== '' && selectedStyle !== null;

  return (
    <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg border border-white/30 space-y-6">
      
      <div>
        <label htmlFor="name" className="text-lg font-semibold text-orange-900 flex items-center mb-2">
          <UserIcon className="w-6 h-6 mr-2 text-orange-500" />
          1. Enter Your Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Ganesh & Family"
          className="w-full px-4 py-3 bg-white/80 border-2 border-orange-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-colors duration-300 placeholder-slate-400"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-orange-900 mb-2">2. Choose a Style</h3>
        <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />
      </div>

      {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-center">{error}</p>}
      
      <div className="pt-4 border-t border-orange-200 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onGenerate}
          disabled={!isFormValid}
          className="w-full px-6 py-4 text-lg font-bold text-white bg-orange-500 rounded-full shadow-lg hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed transform hover:scale-105 hover:shadow-xl transition-all duration-300"
        >
          Generate Greeting Card
        </button>
      </div>
    </div>
  );
};