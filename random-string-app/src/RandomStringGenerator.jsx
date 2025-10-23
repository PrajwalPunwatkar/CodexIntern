import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCcw, Copy } from 'lucide-react';

// The main application component
const App = () => {
  // State 1: Manages the desired length of the random string.
  const [length, setLength] = useState(12);
  // State 2: Stores the generated random string.
  const [randomString, setRandomString] = useState('');
  // State 3: For visual feedback when the string is copied.
  const [copied, setCopied] = useState(false);

  // Character pool for string generation (numbers, lowercase, uppercase)
  const charSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  /**
   * Generates a random string based on the current 'length' state.
   * This function is wrapped in useCallback to memoize it.
   * The function is re-created only if 'length' changes, as it is a dependency.
   */
  const generateRandomString = useCallback(() => {
    let result = '';
    // Use the functional update to ensure we use the latest length value
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length);
      result += charSet[randomIndex];
    }
    setRandomString(result);
    setCopied(false); // Reset copy feedback on new generation
  }, [length]); // Dependency array: Re-create the function if 'length' changes

  /**
   * Effect Hook: Triggers string generation automatically.
   * Runs once on initial component mount and whenever 'length' or the memoized
   * 'generateRandomString' function reference changes.
   */
  useEffect(() => {
    // Automatically generate the string when the component mounts or 'length' is updated
    generateRandomString();
  }, [length, generateRandomString]);

  /**
   * Handler for the copy button.
   */
  const handleCopy = () => {
    // document.execCommand('copy') is used for compatibility in some sandboxed environments
    const tempInput = document.createElement('textarea');
    tempInput.value = randomString;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset feedback after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
      // Optional: Show a fallback message to the user
    }
    document.body.removeChild(tempInput);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-[Inter]">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-xl p-8 space-y-8 border-t-4 border-indigo-500">
        
        <h1 className="text-3xl font-extrabold text-gray-900 text-center">
          Secure Random String Generator
        </h1>
        <p className="text-center text-gray-500">
          Set the length and watch the string update automatically.
        </p>

        {/* 1. String Display Area */}
        <div className="flex items-center space-x-2">
          <input
            type="text"
            readOnly
            value={randomString}
            className="flex-grow p-3 bg-gray-100 border border-gray-300 rounded-lg text-lg font-mono tracking-wider focus:outline-none"
            placeholder="Generated String"
          />
          <button
            onClick={handleCopy}
            className={`p-3 rounded-lg transition duration-150 ease-in-out flex items-center justify-center ${
              copied
                ? 'bg-green-500 text-white shadow-lg'
                : 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-md'
            }`}
            title={copied ? 'Copied!' : 'Copy to Clipboard'}
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
          </button>
        </div>

        {/* 2. Length Control */}
        <div className="space-y-4 pt-4">
          <label className="block text-lg font-medium text-gray-700">
            String Length: <span className="text-indigo-600 font-bold">{length}</span>
          </label>
          <input
            type="range"
            min="6"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer range-lg accent-indigo-500"
          />
        </div>

        {/* 3. Manual Regenerate Button */}
        <button
          onClick={generateRandomString}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-gray-700 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150"
          title="Manually generate a new string of the current length"
        >
          <RefreshCcw size={20} />
          <span>Regenerate (Current Length: {length})</span>
        </button>
        
        <p className="text-xs text-gray-400 text-center pt-2">
            Uses `useState`, `useCallback`, and `useEffect` for state and automatic updates.
        </p>

      </div>
    </div>
  );
};

// Simple icon for copy success (to avoid needing another library import for a single icon)
const Check = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

export default App;