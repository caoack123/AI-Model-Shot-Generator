import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import PromptInput from './components/PromptInput';
import GeneratedImages from './components/GeneratedImages';
import Button from './components/Button';
import Gallery from './components/Gallery';
import ProductCopyGenerator from './components/ProductCopyGenerator';
import { generateModelShots, generateProductCopy } from './services/geminiService';
import type { UploadedFile, GeneratedImage, ProductCopy, GalleryItem } from './types';

type Tab = 'generator' | 'copy' | 'gallery';

const getImageDetails = (base64String: string): Promise<{ width: number, height: number, size: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const head = 'data:image/png;base64,';
      const sizeInBytes = Math.round((base64String.length - head.length) * 3 / 4);
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight,
        size: sizeInBytes,
      });
    };
    img.onerror = (err) => {
      reject(err);
    };
    img.src = base64String;
  });
};


const App: React.FC = () => {
  // Shared state
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('generator');

  // Model Shot Generator state
  const [prompts, setPrompts] = useState<string[]>(['Female model', 'Studio background']);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoadingImages, setIsLoadingImages] = useState<boolean>(false);
  const [imageError, setImageError] = useState<string | null>(null);

  // Product Copy Generator state
  const [productCopy, setProductCopy] = useState<ProductCopy[]>([]);
  const [isLoadingCopy, setIsLoadingCopy] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  // Gallery state
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  useEffect(() => {
    try {
      const savedGallery = localStorage.getItem('ai-model-shot-gallery');
      if (savedGallery) {
        setGallery(JSON.parse(savedGallery));
      }
    } catch (error) {
      console.error("Failed to load gallery from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ai-model-shot-gallery', JSON.stringify(gallery));
    } catch (error)
      {
      console.error("Failed to save gallery to localStorage", error);
    }
  }, [gallery]);

  const handleImageUpload = (file: UploadedFile) => {
    setUploadedFile(file);
    setGeneratedImages([]);
    setImageError(null);
    setProductCopy([]);
    setCopyError(null);
    setActiveTab('generator');
  };

  const handleGenerateImages = useCallback(async () => {
    if (!uploadedFile) {
      setImageError('Please upload an image first.');
      return;
    }
    setIsLoadingImages(true);
    setImageError(null);
    setGeneratedImages([]);

    const fullPrompt = `On a model, ${prompts.join(', ')}. The apparel is the main focus. High quality, photorealistic.`;
    
    try {
      const imageStrings = await generateModelShots({
        imageData: uploadedFile.base64,
        mimeType: uploadedFile.file.type,
        prompt: fullPrompt
      });

      const imageDetailsPromises = imageStrings.map(async (src, index) => {
        const details = await getImageDetails(src);
        const mimeType = src.substring(src.indexOf(':') + 1, src.indexOf(';'));
        const extension = mimeType.split('/')[1] || 'png';
        return {
          src,
          name: `model-shot-${index + 1}.${extension}`,
          ...details,
        };
      });

      const imagesWithDetails = await Promise.all(imageDetailsPromises);
      setGeneratedImages(imagesWithDetails);
    } catch (err) {
      console.error(err);
      setImageError('Failed to generate images. The model may have refused the request. Please try a different prompt or image.');
    } finally {
      setIsLoadingImages(false);
    }
  }, [uploadedFile, prompts]);
  
  const handleGenerateCopy = useCallback(async () => {
    if (!uploadedFile) {
      setCopyError('Please upload an image first.');
      return;
    }
    setIsLoadingCopy(true);
    setCopyError(null);
    setProductCopy([]);

    try {
        const copyResults = await generateProductCopy({
            imageData: uploadedFile.base64,
            mimeType: uploadedFile.file.type,
        });
        setProductCopy(copyResults);
    } catch(err) {
        console.error(err);
        setCopyError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
        setIsLoadingCopy(false);
    }
  }, [uploadedFile]);

  const handleSaveToGallery = (image: GeneratedImage) => {
    if (!uploadedFile) return;
    const newGalleryItem: GalleryItem = {
        id: crypto.randomUUID(),
        generatedImage: image,
        prompts: [...prompts],
        originalImageBase64: uploadedFile.base64,
    };
    setGallery(prev => [newGalleryItem, ...prev]);
  };

  const handleDeleteFromGallery = (id: string) => {
    setGallery(prev => prev.filter(item => item.id !== id));
  };
  
  const handleReuseFromGallery = (item: GalleryItem) => {
    setPrompts(item.prompts);
    setActiveTab('generator');
  };

  const TabButton = ({ tabId, children }: { tabId: Tab, children: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(tabId)}
      className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${activeTab === tabId ? 'bg-blue-500/20 text-blue-300' : 'text-gray-400 hover:bg-gray-800'}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[450px_1fr] gap-6">
          {/* Left Column: Controls */}
          <div className="flex flex-col gap-6">
            <ImageUpload onImageUpload={handleImageUpload} />
            {uploadedFile && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                 <div className="flex items-center space-x-2 border-b border-gray-800 pb-4 mb-4">
                    <TabButton tabId="generator">Model Shot</TabButton>
                    <TabButton tabId="copy">Product Copy</TabButton>
                    <TabButton tabId="gallery">Gallery</TabButton>
                 </div>

                 {activeTab === 'generator' && (
                    <>
                        <PromptInput
                            prompts={prompts}
                            onAddPrompt={(p) => setPrompts(prev => [...prev, p])}
                            onRemovePrompt={(i) => setPrompts(prev => prev.filter((_, idx) => idx !== i))}
                        />
                        <div className="mt-6">
                        <Button
                            onClick={handleGenerateImages}
                            disabled={isLoadingImages || !uploadedFile}
                            className="w-full text-base"
                        >
                            {isLoadingImages ? 'Generating...' : '✨ Generate 4 Model Shots'}
                        </Button>
                        </div>
                    </>
                 )}
                 {activeTab === 'copy' && (
                    <ProductCopyGenerator 
                      onGenerate={handleGenerateCopy}
                      isLoading={isLoadingCopy}
                      error={copyError}
                      copy={productCopy}
                      disabled={!uploadedFile || isLoadingCopy}
                    />
                 )}
                 {activeTab === 'gallery' && (
                     <div className="text-center text-gray-500 py-8">
                        <p>Your saved creations are in the gallery.</p>
                        <p className="text-sm">View them in the main panel on the right.</p>
                     </div>
                 )}
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="min-h-[60vh]">
            {activeTab === 'gallery' ? (
                <Gallery items={gallery} onDelete={handleDeleteFromGallery} onReuse={handleReuseFromGallery} />
            ) : (
                <GeneratedImages
                    images={generatedImages}
                    isLoading={isLoadingImages}
                    error={imageError}
                    onSaveToGallery={handleSaveToGallery}
                />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;