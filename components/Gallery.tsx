import React from 'react';
import type { GalleryItem } from '../types';

interface GalleryProps {
    items: GalleryItem[];
    onDelete: (id: string) => void;
    onReuse: (item: GalleryItem) => void;
}

const Gallery: React.FC<GalleryProps> = ({ items, onDelete, onReuse }) => {
    if (items.length === 0) {
        return (
            <div className="bg-gray-900/70 border border-gray-800 rounded-xl p-4 min-h-full flex flex-col justify-center">
                <div className="flex flex-col items-center justify-center h-full text-gray-600 text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                    <h3 className="text-xl mt-4 font-semibold text-gray-400">Your Gallery is Empty</h3>
                    <p className="mt-1">Save generated images to see them here.</p>
                </div>
            </div>
        );
    }
    return (
        <div className="space-y-4">
             <h2 className="text-2xl font-bold text-gray-200 px-1">My Gallery</h2>
            {items.map(item => (
                <div key={item.id} className="bg-gray-900 border border-gray-800 rounded-xl flex flex-col md:flex-row gap-4 p-4">
                    <img src={item.generatedImage.src} alt="Generated model shot" className="w-full md:w-36 h-36 object-contain rounded-lg bg-black flex-shrink-0" />
                    <div className="flex-grow flex flex-col">
                        <div className="flex justify-between items-start">
                             <p className="font-semibold text-gray-200 text-base">{item.generatedImage.name}</p>
                             <img src={item.originalImageBase64} alt="Original product" className="w-12 h-12 object-contain rounded-md border-2 border-gray-700 ml-2"/>
                        </div>
                       
                        <div className="mt-2">
                             <p className="text-sm font-medium text-gray-400 mb-1.5">Prompts Used:</p>
                             <div className="flex flex-wrap gap-1.5">
                                {item.prompts.map((prompt, i) => (
                                    <span key={i} className="bg-blue-500/20 text-blue-300 text-xs font-medium px-2.5 py-1 rounded-full">{prompt}</span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-auto pt-3 flex gap-2">
                             <button onClick={() => onReuse(item)} className="text-sm flex-1 bg-gray-700 text-gray-200 font-medium px-3 py-1.5 rounded-md hover:bg-gray-600 transition-colors">Reuse Prompts</button>
                             <button onClick={() => onDelete(item.id)} className="text-sm flex-1 bg-red-900/40 text-red-300 font-medium px-3 py-1.5 rounded-md hover:bg-red-900/70 transition-colors">Delete</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Gallery;