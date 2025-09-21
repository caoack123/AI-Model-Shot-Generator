import React, { useState, useEffect } from 'react';
import Spinner from './Spinner';
import type { GeneratedImage } from '../types';

interface GeneratedImagesProps {
  images: GeneratedImage[];
  isLoading: boolean;
  error: string | null;
  onSaveToGallery: (image: GeneratedImage) => void;
}

const loadingMessages = [
  "Warming up the virtual studio...",
  "Choosing the perfect model...",
  "Adjusting the lighting...",
  "Styling the apparel...",
  "Capturing the perfect shot...",
  "Developing the photos...",
  "Almost ready, adding final touches..."
];

const formatBytes = (bytes: number, decimals = 2) => {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

const GeneratedImages: React.FC<GeneratedImagesProps> = ({ images, isLoading, error, onSaveToGallery }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (isLoading) {
      const intervalId = setInterval(() => {
        setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
      }, 2500);
      return () => clearInterval(intervalId);
    }
  }, [isLoading]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <Spinner />
          <p className="mt-4 text-lg text-gray-400 animate-pulse">{loadingMessages[messageIndex]}</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-red-900/20 border border-red-800/50 rounded-lg p-6">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <p className="mt-4 text-center text-red-300">{error}</p>
        </div>
      );
    }

    if (images.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {images.map((image, index) => (
            <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden group flex flex-col">
              <div className="w-full overflow-hidden bg-black aspect-square">
                <img src={image.src} alt={`Generated model shot ${index + 1}`} className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-4 bg-gray-900/50 flex flex-col flex-grow">
                <p className="font-semibold text-gray-200 truncate" title={image.name}>{image.name}</p>
                <p className="text-sm text-gray-500">{image.width} x {image.height} &bull; {formatBytes(image.size)}</p>
                <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => onSaveToGallery(image)}
                      className="inline-flex items-center gap-2 w-full justify-center text-center px-4 py-2 bg-gray-700 text-gray-200 font-medium text-sm rounded-lg hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-3.13L5 18V4z" />
                        </svg>
                        Save
                    </button>
                    <a
                      href={image.src}
                      download={image.name}
                      className="inline-flex items-center gap-2 w-full justify-center text-center px-4 py-2 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      Download
                    </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-600 text-center p-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        <h3 className="text-xl mt-4 font-semibold text-gray-400">Your results will appear here</h3>
        <p className="mt-1 max-w-sm">Upload a product image and customize the prompts to generate your first model shot.</p>
      </div>
    );
  };

  return (
    <div className="bg-gray-900/70 border border-gray-800 rounded-xl p-4 min-h-full flex flex-col justify-center">
      {renderContent()}
    </div>
  );
};

export default GeneratedImages;