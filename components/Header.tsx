
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 border-b border-gray-700/50">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            WebBuild AI
          </span>
        </h1>
        <p className="mt-2 text-lg text-gray-300">
          Your Personal AI Web Developer
        </p>
      </div>
    </header>
  );
};

export default Header;
