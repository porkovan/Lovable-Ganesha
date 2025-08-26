import React, { useState, useMemo } from 'react';
import type { TemplateStyle } from '../types';
import { StyleSelector } from './StyleSelector';
import { UserIcon, PhoneIcon, LocationMarkerIcon } from './icons';

interface UserInputFormProps {
  name: string;
  setName: (name: string) => void;
  mobileNumber: string;
  setMobileNumber: (mobileNumber: string) => void;
  city: string;
  setCity: (city: string) => void;
  selectedStyle: TemplateStyle | null;
  setSelectedStyle: (style: TemplateStyle) => void;
  onGenerate: () => void;
  error: string | null;
}

const validateMobileNumber = (number: string): boolean => {
  const mobileRegex = /^\d{10}$/;
  return mobileRegex.test(number);
};

export const UserInputForm: React.FC<UserInputFormProps> = ({
  name,
  setName,
  mobileNumber,
  setMobileNumber,
  city,
  setCity,
  selectedStyle,
  setSelectedStyle,
  onGenerate,
  error,
}) => {
  const [mobileError, setMobileError] = useState<string | null>(null);

  const handleMobileChange = (value: string) => {
    // Allow only numbers and limit to 10 digits
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue.length <= 10) {
      setMobileNumber(numericValue);
      if (numericValue.length > 0 && !validateMobileNumber(numericValue)) {
        setMobileError('Must be 10 digits.');
      } else {
        setMobileError(null);
      }
    }
  };

  const isFormValid = useMemo(() => {
    return name.trim() !== '' && selectedStyle !== null && validateMobileNumber(mobileNumber) && city.trim() !== '';
  }, [name, selectedStyle, mobileNumber, city]);

  return (
    <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg border border-white/30 space-y-6">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="text-lg font-semibold text-orange-900 flex items-center mb-2">
            <UserIcon className="w-6 h-6 mr-2 text-orange-500" />
            1. Your Name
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
          <label htmlFor="mobile" className="text-lg font-semibold text-orange-900 flex items-center mb-2">
            <PhoneIcon className="w-6 h-6 mr-2 text-orange-500" />
            2. Mobile Number
          </label>
          <input
            id="mobile"
            type="tel"
            value={mobileNumber}
            onChange={(e) => handleMobileChange(e.target.value)}
            placeholder="10-digit mobile number"
            className={`w-full px-4 py-3 bg-white/80 border-2 rounded-lg focus:ring-2 focus:border-transparent transition-colors duration-300 placeholder-slate-400 ${mobileError ? 'border-red-500 focus:ring-red-400' : 'border-orange-200 focus:ring-orange-400'}`}
          />
          {mobileError && <p className="text-red-600 text-xs mt-1">{mobileError}</p>}
        </div>

        <div>
          <label htmlFor="city" className="text-lg font-semibold text-orange-900 flex items-center mb-2">
            <LocationMarkerIcon className="w-6 h-6 mr-2 text-orange-500" />
            3. City
          </label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Mumbai"
            className="w-full px-4 py-3 bg-white/80 border-2 border-orange-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-colors duration-300 placeholder-slate-400"
          />
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-orange-900 mb-2">4. Choose a Style</h3>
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