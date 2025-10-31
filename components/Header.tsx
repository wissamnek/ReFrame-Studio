import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-600">
          ReFrame Studio
        </h1>
        <p className="mt-2 text-md text-gray-600">
          Transform your product photos with professional and creative backgrounds in a single click.
        </p>
      </div>
    </header>
  );
};