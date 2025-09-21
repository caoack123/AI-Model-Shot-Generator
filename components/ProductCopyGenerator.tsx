import React, { useState } from 'react';
import type { ProductCopy } from '../types';
import Spinner from './Spinner';
import Button from './Button';

interface ProductCopyGeneratorProps {
    onGenerate: () => void;
    isLoading: boolean;
    error: string | null;
    copy: ProductCopy[];
    disabled: boolean;
}

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            aria-label="Copy text"
        >
            {copied ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                    <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h6a2 2 0 00-2-2H5z" />
                </svg>
            )}
        </button>
    );
};

const ProductCopyGenerator: React.FC<ProductCopyGeneratorProps> = ({ onGenerate, isLoading, error, copy, disabled }) => {
    return (
        <div className="space-y-4">
            {!copy.length && !isLoading && !error && (
                 <div className="text-center p-4">
                    <p className="text-gray-400 mb-4">Generate SEO-friendly titles and descriptions for your product.</p>
                    <Button onClick={onGenerate} disabled={disabled} className="w-full">
                        Generate Product Copy
                    </Button>
                </div>
            )}
            
            {isLoading && (
                 <div className="flex flex-col items-center justify-center h-full p-8">
                    <Spinner />
                    <p className="mt-4 text-lg text-gray-400">Writing creative copy...</p>
                </div>
            )}

            {error && (
                 <div className="flex flex-col items-center justify-center bg-red-900/20 border border-red-800/50 rounded-lg p-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="mt-2 text-center text-red-300">{error}</p>
                </div>
            )}
            
            {copy.length > 0 && (
                <div className="space-y-5">
                    {copy.map((item, index) => (
                        <div key={index} className="bg-gray-800/50 p-4 rounded-lg space-y-3 border border-gray-800">
                            <h3 className="text-base font-semibold text-blue-300">Version {index + 1}</h3>
                            <div className="relative">
                                <p className="text-xs font-medium text-gray-400 mb-1">Title</p>
                                <p className="text-gray-200 bg-gray-700/50 p-3 rounded-md pr-12 text-sm">{item.title}</p>
                                <CopyButton textToCopy={item.title} />
                            </div>
                            <div className="relative">
                                <p className="text-xs font-medium text-gray-400 mb-1">Description</p>
                                <p className="text-gray-300 text-sm whitespace-pre-wrap bg-gray-700/50 p-3 rounded-md pr-12 text-sm leading-relaxed">{item.description}</p>
                                <CopyButton textToCopy={item.description} />
                            </div>
                        </div>
                    ))}
                    <Button onClick={onGenerate} disabled={disabled} className="w-full">
                        ✨ Regenerate Copy
                    </Button>
                </div>
            )}
        </div>
    );
};

export default ProductCopyGenerator;