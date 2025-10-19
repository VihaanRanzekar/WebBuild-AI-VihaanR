
import React, { useState, useCallback } from 'react';
import type { GeneratedCode } from '../types';

interface ResultDisplayProps {
  code: GeneratedCode;
  onReset: () => void;
}

type Tab = 'Preview' | 'Code';

const ResultDisplay: React.FC<ResultDisplayProps> = ({ code, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Preview');

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code.html);
    alert('Code copied to clipboard!');
  }, [code.html]);

  return (
    <div className="bg-gray-800/50 rounded-2xl shadow-2xl border border-gray-700/60 overflow-hidden">
      <div className="p-4 bg-gray-900/50 border-b border-gray-700/60 flex justify-between items-center">
        <div className="flex space-x-1">
          {['Preview', 'Code'].map((tabName) => (
            <button
              key={tabName}
              onClick={() => setActiveTab(tabName as Tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                activeTab === tabName
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              {tabName}
            </button>
          ))}
        </div>
        <button
          onClick={onReset}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 text-sm"
        >
          Start Over
        </button>
      </div>

      <div className="p-1 md:p-2 bg-gray-900">
        {activeTab === 'Preview' ? (
          <div className="w-full h-[60vh] bg-white rounded-lg">
            <iframe
              srcDoc={code.html}
              title="Website Preview"
              className="w-full h-full border-0 rounded-lg"
              sandbox="allow-scripts"
            />
          </div>
        ) : (
          <div className="relative h-[60vh]">
            <button 
              onClick={handleCopy}
              className="absolute top-3 right-3 bg-gray-700 hover:bg-gray-600 text-white text-xs font-semibold py-1 px-3 rounded-md transition-colors"
            >
              Copy
            </button>
            <pre className="h-full w-full overflow-auto p-4 bg-gray-900 text-sm text-green-300 rounded-lg font-mono">
              <code>{code.html}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
