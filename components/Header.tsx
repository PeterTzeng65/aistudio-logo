
import React from 'react';
import { SparklesIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 border-b border-gray-700 p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center">
        <SparklesIcon className="w-8 h-8 text-cyan-400 mr-3" />
        <h1 className="text-2xl font-bold text-white tracking-wider">
          AI 專業人像創作應用程式
        </h1>
      </div>
    </header>
  );
};

export default Header;
