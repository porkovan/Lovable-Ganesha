
import React from 'react';
import { TEMPLATE_STYLES } from '../constants';
import type { TemplateStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: TemplateStyle | null;
  onSelectStyle: (style: TemplateStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {TEMPLATE_STYLES.map((style) => (
        <button
          key={style.id}
          onClick={() => onSelectStyle(style.id)}
          className={`p-3 text-center rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 ${
            selectedStyle === style.id
              ? 'border-orange-500 bg-orange-100 shadow-lg scale-105'
              : 'border-orange-200 bg-white hover:border-orange-400 hover:shadow-md hover:scale-105'
          }`}
        >
          <div className={`w-full h-8 rounded-lg bg-gradient-to-r ${style.colors} mb-2`}></div>
          <h4 className="font-semibold text-sm text-slate-800">{style.name}</h4>
          <p className="text-xs text-slate-500 hidden sm:block">{style.description}</p>
        </button>
      ))}
    </div>
  );
};