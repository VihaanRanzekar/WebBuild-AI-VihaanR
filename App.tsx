
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { generateWebsiteCode } from './services/geminiService';
import type { GeneratedCode, UserPreferences } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedCode, setGeneratedCode] = useState<GeneratedCode | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (preferences: UserPreferences) => {
    setIsLoading(true);
    setError(null);
    setGeneratedCode(null);

    try {
      const code = await generateWebsiteCode(preferences);
      if (code && code.html) {
        setGeneratedCode(code);
      } else {
        setError('The AI returned an unexpected format. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to generate the website. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setGeneratedCode(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans antialiased">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-4">
              <LoadingSpinner />
              <p className="text-lg text-gray-300">Building your vision... this may take a moment.</p>
            </div>
          ) : error ? (
            <div className="text-center">
              <p className="text-red-400 text-lg mb-4">{error}</p>
              <button
                onClick={handleReset}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                Try Again
              </button>
            </div>
          ) : generatedCode ? (
            <ResultDisplay code={generatedCode} onReset={handleReset} />
          ) : (
            <InputForm onGenerate={handleGenerate} />
          )}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
