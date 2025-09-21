import React, { useState } from 'react';

interface PromptInputProps {
  prompts: string[];
  onAddPrompt: (prompt: string) => void;
  onRemovePrompt: (index: number) => void;
}

const QUICK_PROMPTS = [
  'Female model', 'Male model', 'Studio background', 'Outdoor, city street', 'Beach background', 'Smiling', 'Looking at camera', 'Walking pose', 'Full body shot', 'Close-up shot'
];

const PromptInput: React.FC<PromptInputProps> = ({ prompts, onAddPrompt, onRemovePrompt }) => {
  const [customPrompt, setCustomPrompt] = useState('');

  const handleAddCustomPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPrompt.trim()) {
      onAddPrompt(customPrompt.trim());
      setCustomPrompt('');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold mb-3 text-gray-200">2. Customize Your Shot</h2>
        <form onSubmit={handleAddCustomPrompt} className="flex gap-2">
            <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., 'wearing sunglasses'"
                className="flex-grow bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            />
            <button 
                type="submit" 
                className="bg-gray-700 text-gray-200 font-semibold px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                disabled={!customPrompt.trim()}
            >
                Add
            </button>
        </form>
      </div>

      <div className="space-y-3">
            <h3 className="text-base font-medium text-gray-300">Quick Prompts</h3>
            <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                    <button
                        key={prompt}
                        onClick={() => onAddPrompt(prompt)}
                        disabled={prompts.includes(prompt)}
                        className="bg-gray-800 text-gray-300 text-sm px-3 py-1.5 rounded-full hover:bg-gray-700 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                       + {prompt}
                    </button>
                ))}
            </div>
        </div>
        
      <div>
          <h3 className="text-base font-medium mb-2 text-gray-300">Active Prompts</h3>
          <div className="flex flex-wrap gap-2 p-3 bg-gray-950/50 rounded-lg min-h-[44px] border border-gray-800">
              {prompts.length > 0 ? prompts.map((prompt, index) => (
                  <span key={index} className="flex items-center bg-blue-500/20 text-blue-300 text-sm font-medium px-3 py-1 rounded-full">
                      {prompt}
                      <button onClick={() => onRemovePrompt(index)} className="ml-2 text-blue-300 hover:text-white focus:outline-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                  </span>
              )) : <p className="text-gray-500 text-sm px-1">Add or select prompts to style your image.</p>}
          </div>
      </div>
    </div>
  );
};

export default PromptInput;