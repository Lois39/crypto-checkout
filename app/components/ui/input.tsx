import React from 'react';
import { ChevronDown } from './icons';

interface TradeInputProps {
  label: string;
  value: string;
  currencyName: string;
  Icon: React.ReactNode;
  onCurrencyClick?: () => void;
  readOnly?: boolean;
  error?: string;
  onChange?: (value: string) => void;
}

export const TradeInput: React.FC<TradeInputProps> = ({
  label,
  value,
  currencyName,
  Icon,
  onCurrencyClick,
  readOnly = false,
  error,
  onChange
}) => {
  return (
    <div className={`border rounded-[30px] p-3 sm:p-4 bg-white hover:shadow-md transition-all duration-200 ${
      error ? 'border-red-300 hover:border-red-400' : 'border-gray-200 hover:border-gray-300'
    }`}>
      <div className="flex justify-between items-start mb-1">
       <span className="text-[12px] sm:text-[14px] text-[#828282] font-medium">
 {label}
</span>
      </div>
        
      <div className="flex justify-between items-center">
<input
  type="text"
  value={value}
  readOnly={readOnly}
  onChange={onChange ? (e) => onChange(e.target.value) : undefined}
  className={`text-lg sm:text-2xl font-semibold w-2/3 outline-none bg-transparent placeholder-gray-300 ${
    readOnly ? 'text-gray-900' : 'text-gray-900'
  }`}
  placeholder="0.00"
/>
        
        <button
          onClick={onCurrencyClick}
          className="flex items-center gap-1 sm:gap-2 bg-gray-50 hover:bg-gray-100 hover:scale-105 py-2 px-2 sm:px-3 rounded-full border border-gray-100 transition-all duration-200"
        >
          {Icon}
          <span className="font-semibold text-brand-teal text-xs sm:text-sm">{currencyName}</span>
          <div className="text-gray-400">
            <ChevronDown />
          </div>
        </button>
      </div>
      
      {error && (
        <div className="mt-2 text-red-500 text-xs">
          {error}
        </div>
      )}
    </div>
  );
};