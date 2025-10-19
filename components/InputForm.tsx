
import React, { useState, useCallback } from 'react';
import { DESIGN_STYLES, COLOR_PALETTES } from '../constants';
import type { UserPreferences } from '../types';

interface InputFormProps {
  onGenerate: (preferences: UserPreferences) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onGenerate }) => {
  const [description, setDescription] = useState('');
  const [designStyle, setDesignStyle] = useState(DESIGN_STYLES[0]);
  const [colorPalette, setColorPalette] = useState(COLOR_PALETTES[0]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim()) {
      onGenerate({ description, designStyle, colorPalette });
    }
  }, [description, designStyle, colorPalette, onGenerate]);

  return (
    <div className="bg-gray-800/50 p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-700/60">
      <h2 className="text-2xl font-bold mb-2 text-center text-gray-100">Describe Your Dream Website</h2>
      <p className="text-center text-gray-400 mb-6">Be as detailed as you want. The more information, the better the result.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
            Website Description
          </label>
          <textarea
            id="description"
            rows={6}
            className="w-full bg-gray-900/70 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 placeholder-gray-500"
            placeholder="e.g., A modern landing page for a new SaaS product called 'SynthWave' that helps developers collaborate..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="designStyle" className="block text-sm font-medium text-gray-300 mb-2">
              Design Style
            </label>
            <select
              id="designStyle"
              className="w-full bg-gray-900/70 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
              value={designStyle}
              onChange={(e) => setDesignStyle(e.target.value)}
            >
              {DESIGN_STYLES.map((style) => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="colorPalette" className="block text-sm font-medium text-gray-300 mb-2">
              Color Palette
            </label>
            <select
              id="colorPalette"
              className="w-full bg-gray-900/70 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
              value={colorPalette}
              onChange={(e) => setColorPalette(e.target.value)}
            >
              {COLOR_PALETTES.map((palette) => (
                <option key={palette} value={palette}>{palette}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={!description.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 ease-in-out shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
          >
            Build My Website
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
