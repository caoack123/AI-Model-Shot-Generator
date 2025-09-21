import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-950/80 backdrop-blur-sm border-b border-gray-800 p-4 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0-6 6v6a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V9a6 6 0 0 0-6-6V3Z" />
                <path d="M5 9h.01" /><path d="M19 9h.01" /><path d="M9 3h.01" /><path d="M15 3h.01" /><path d="M9 21h.01" /><path d="M15 21h.01" /><path d="M5 15h.01" /><path d="M19 15h.01" />
            </svg>
            <h1 className="text-lg md:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                AI Model Shot Generator
            </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;