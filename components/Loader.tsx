import React, { useState, useEffect } from 'react';

const messages = [
    "Analyzing style...",
    "Understanding product...",
    "Brainstorming backgrounds...",
    "Painting pixels...",
    "Adding finishing touches...",
];

export const Loader: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % messages.length);
        }, 2000); // Change message every 2 seconds

        return () => clearInterval(intervalId);
    }, []);


  return (
    <div className="fixed inset-0 bg-white bg-opacity-75 backdrop-blur-sm flex flex-col justify-center items-center z-50">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-blue-600"></div>
      <p className="mt-4 text-lg font-semibold text-gray-700" aria-live="polite">{messages[messageIndex]}</p>
      <p className="text-sm text-gray-500">This may take a few moments.</p>
    </div>
  );
};
