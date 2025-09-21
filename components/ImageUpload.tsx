import React, { useState, useCallback, useRef } from 'react';
import type { UploadedFile } from '../types';

interface ImageUploadProps {
  onImageUpload: (file: UploadedFile) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        onImageUpload({ file, base64: base64String });
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const onFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    handleFileChange(file || null);
  };

  const onDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files?.[0];
    handleFileChange(file || null);
  };

  const onDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragOver(true);
  };

  const onDragLeave = () => {
    setDragOver(false);
  };
  
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">1. Upload Product Image</h2>
        <label
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className={`relative flex justify-center items-center w-full h-56 border border-gray-700 rounded-lg cursor-pointer transition-colors duration-300 overflow-hidden group
                ${dragOver ? 'border-blue-500 bg-gray-800' : 'bg-gray-900/50 hover:border-gray-600'}`}
        >
            <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={onFileSelect} />
            {imagePreview ? (
                <>
                    <img src={imagePreview} alt="Preview" className="h-full w-full object-contain" />
                    <div 
                        onClick={(e) => { e.preventDefault(); triggerFileSelect(); }}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                       <p className="text-white font-semibold">Choose a different image</p>
                    </div>
                </>
            ) : (
                <div className="text-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3" /></svg>
                    <p className="mt-2 font-medium">Drag & drop or <span className="font-semibold text-blue-400">click to browse</span></p>
                    <p className="text-xs mt-1">PNG, JPG, WEBP supported</p>
                </div>
            )}
        </label>
    </div>
  );
};

export default ImageUpload;