import React, { useState } from 'react';
import { downloadImage } from '../utils/fileUtils';

interface ResultCardProps {
    imageDataUrl: string;
    index: number;
    isSelected: boolean;
    onSelect: () => void;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const CheckCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const ResultCard: React.FC<ResultCardProps> = ({ imageDataUrl, index, isSelected, onSelect }) => {
    return (
        <div className={`relative group border-2 rounded-xl overflow-hidden shadow-sm transition-all duration-300 ${isSelected ? 'border-blue-500 ring-4 ring-blue-200' : 'border-gray-200'}`}>
            <img src={imageDataUrl} alt={`Result ${index + 1}`} className="w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex flex-col justify-end p-4">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col sm:flex-row gap-2">
                    <button
                        onClick={() => downloadImage(imageDataUrl, `product_variation_${index + 1}.png`)}
                        className="flex-1 flex items-center justify-center px-4 py-2 bg-white text-gray-800 rounded-md font-semibold text-sm hover:bg-gray-200 transition-colors"
                    >
                       <DownloadIcon /> Download
                    </button>
                    <button
                        onClick={onSelect}
                        className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md font-semibold text-sm transition-colors ${isSelected ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                    >
                        <CheckCircleIcon /> {isSelected ? 'Selected' : 'Select as Final'}
                    </button>
                </div>
            </div>
        </div>
    )
};


interface ResultsGridProps {
  images: string[];
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ images }) => {
  const [finalImageIndex, setFinalImageIndex] = useState<number | null>(null);
  
  return (
    <div className="mt-12 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">Generated Results</h2>
      <p className="text-center text-gray-600 mb-8">Choose the best result for you.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
        {images.map((image, index) => (
          <ResultCard 
            key={index} 
            imageDataUrl={image} 
            index={index} 
            isSelected={finalImageIndex === index}
            onSelect={() => setFinalImageIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};