import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'tab-active' | 'tab-inactive' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = "transition-all duration-200 font-medium flex items-center justify-center hover:scale-105 active:scale-95";
  
  const variants = {
    primary: "bg-[#013941] text-white rounded-full py-3 px-4 sm:py-4 sm:px-6 text-sm sm:text-base font-semibold shadow-md hover:shadow-lg hover:bg-[#023a3f]",
    'tab-active': "bg-[#012e32] text-white rounded-full py-2 px-3 sm:py-3 sm:px-4 text-xs shadow-sm hover:shadow-md",
    'tab-inactive': "bg-[#F3F4F6] text-gray-700 py-2 px-3 sm:py-3 sm:px-4 text-xs hover:bg-gray-200",
    outline: "border border-gray-200 bg-white text-gray-700 rounded-full py-2 px-4 hover:border-gray-300 hover:bg-gray-50"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};