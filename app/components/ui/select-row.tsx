import React from 'react';
import { ChevronDown } from './icons';

interface SelectRowProps {
  label: string;
  placeholder: string;
  onClick?: () => void;
  error?: string;
}

export const SelectRow: React.FC<SelectRowProps> = ({ label, placeholder, onClick, error }) => {
  return (
    <div className="mb-3 sm:mb-4">
      <label className="text-brand-teal font-semibold text-xs sm:text-sm mb-2 block">{label}</label>
      <button
        onClick={onClick}
        className={`w-full flex justify-between items-center border rounded-[20px] p-3 sm:p-4 bg-white hover:shadow-md text-left transition-all duration-200 hover:scale-[1.02] ${
          error ? 'border-red-300 hover:border-red-400' : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <span className="text-brand-teal font-medium text-sm sm:text-base">{placeholder}</span>
        <div className="text-gray-400 transition-transform duration-200 group-hover:rotate-180">
          <ChevronDown />
        </div>
      </button>
      
      {error && (
        <div className="mt-2 text-red-500 text-xs">
          {error}
        </div>
      )}
    </div>
  );
};