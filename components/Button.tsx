import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`
        px-6 py-3 font-semibold text-white rounded-lg shadow-md
        bg-blue-600 hover:bg-blue-500
        focus:outline-none focus:ring-4 focus:ring-blue-500/50
        transition-all duration-200 ease-in-out
        disabled:opacity-60 disabled:cursor-not-allowed disabled:bg-gray-700
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;