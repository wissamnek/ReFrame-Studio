import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultsGrid } from './components/ResultsGrid';
import { Loader } from './components/Loader';
import { AccessCodeGate } from './components/AccessCodeGate';
import { ContactModal } from './components/ContactModal';
import { generateImageVariations } from './services/geminiService';

const promptSuggestions = [
    "a soft, professional background in the style of the reference image",
    "a detailed and harmonious background inspired by the reference image",
    "a background with strong, distinctive lighting like the reference image",
    "a creative, artistic background blending elements from the reference image"
];


const App: React.FC = () => {
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [productImage, setProductImage] = useState<File | null>(null);
  const [styleImage, setStyleImage] = useState<File | null>(null);
  const [productImageUrl, setProductImageUrl] = useState<string | null>(null);
  const [styleImageUrl, setStyleImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [showContactModal, setShowContactModal] = useState<boolean>(false);

  const handleProductImageUpload = (file: File) => {
    setProductImage(file);
    setProductImageUrl(URL.createObjectURL(file));
  };

  const handleStyleImageUpload = (file: File) => {
    setStyleImage(file);
    setStyleImageUrl(URL.createObjectURL(file));
  };

  const handleGenerate = useCallback(async () => {
    if (!productImage || !styleImage) {
      setError("Please upload both the product image and the style reference image.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const fullPrompt = `An image of the product from the first picture, with ${prompt.trim() || 'a new background in the style and colors of the second picture'}. Keep the original product, its logo and any data on it exactly the same.`;
      const images = await generateImageVariations(productImage, styleImage, fullPrompt);
      setGeneratedImages(images);
    } catch (err) {
      console.error(err);
      // The error from the service is now more user-friendly.
      setError(err instanceof Error ? err.message : "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [productImage, styleImage, prompt]);

  const handleContactClick = () => {
    setShowContactModal(true);
  };

  const renderMainContent = () => (
    <>
      <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <ImageUploader
            id="product-image"
            label="1. Product Image"
            onImageUpload={handleProductImageUpload}
            previewUrl={productImageUrl}
          />
          <ImageUploader
            id="style-image"
            label="2. Style Reference"
            onImageUpload={handleStyleImageUpload}
            previewUrl={styleImageUrl}
          />
        </div>

        <div className="mb-8">
          <label htmlFor="prompt" className="text-lg font-semibold text-gray-700 mb-2 block">3. Describe the new background</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., a minimal marble surface with soft morning light"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            rows={3}
            aria-label="Background description prompt"
          />
          <div className="mt-2 flex flex-wrap gap-2 items-center">
            <span className="text-sm text-gray-500 self-center mr-2">Suggestions:</span>
            {promptSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setPrompt(suggestion)}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="my-4 p-4 bg-red-100 text-red-700 rounded-lg text-center" role="alert">
            {error}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={handleGenerate}
            disabled={!productImage || !styleImage || isLoading}
            className="w-full sm:w-auto px-12 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            {isLoading ? 'Generating...' : 'Generate Backgrounds'}
          </button>
        </div>
      </div>

      {isLoading && <Loader />}

      {!isLoading && generatedImages.length > 0 && (
        <ResultsGrid images={generatedImages} />
      )}
    </>
  );

  return (
    <div className="min-h-screen text-gray-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {isVerified ? renderMainContent() : <AccessCodeGate onVerified={() => setIsVerified(true)} />}
      </main>

      <footer className="text-center py-6 text-gray-500 text-sm">
        <div className="space-y-4">
            <button
                onClick={handleContactClick}
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
                تواصل مع المصمم
            </button>
            <p>Developed with AI</p>
        </div>
      </footer>
      {showContactModal && <ContactModal onClose={() => setShowContactModal(false)} />}
    </div>
  );
};

export default App;