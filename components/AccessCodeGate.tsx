import React, { useState } from 'react';

interface AccessCodeGateProps {
  onVerified: () => void;
}

// Set the access code directly.
const ACCESS_CODE = "wissam";

export const AccessCodeGate: React.FC<AccessCodeGateProps> = ({ onVerified }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleVerify = () => {
    if (code.trim().toLowerCase() === ACCESS_CODE.toLowerCase()) {
      setError(null);
      onVerified();
    } else {
      setError('Incorrect code. Please try again.');
    }
  };
  
  const handleRequestCode = () => {
    alert('To get an access code, please contact the page administrator.');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleVerify();
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Enter Access Code</h2>
      <p className="text-gray-600 mb-6">To use the application, please enter your access code.</p>
      
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter code here"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Access Code"
        aria-describedby="code-error"
      />
      
      {error && (
        <p id="code-error" className="text-red-500 text-sm mt-2">{error}</p>
      )}

      <button
        onClick={handleVerify}
        className="w-full mt-4 px-12 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-400 transition-all duration-300"
      >
        Verify Code
      </button>

      <div className="mt-6">
        <button
          onClick={handleRequestCode}
          className="text-sm text-blue-600 hover:underline"
        >
          Don't have a code? Request one
        </button>
      </div>
    </div>
  );
};