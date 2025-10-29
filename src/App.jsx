import { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import TreeVisualizer from './components/TreeVisualizer';
import JsonInput from './components/JsonInput';
import SearchBar from './components/SearchBar';
import 'reactflow/dist/style.css';
import './App.css';

function App() {
  const [jsonInput, setJsonInput] = useState('');
  const [parsedJson, setParsedJson] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('darkMode') === 'true'
  );

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
    document.documentElement.classList.toggle('dark', savedDarkMode);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => {
      const newValue = !prev;
      localStorage.setItem('darkMode', String(newValue));
      document.documentElement.classList.toggle('dark', newValue);
      return newValue;
    });
  }, []);

  const clearAll = useCallback(() => {
    setJsonInput('');
    setParsedJson('');
    setSearchQuery('');
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Panel */}
      <div className="w-1/3 p-4 border-r border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            JSON Tree Visualizer
          </h1>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </div>

        <div className="space-y-6">
          <JsonInput
            jsonInput={jsonInput}
            setJsonInput={setJsonInput}
            setParsedJson={setParsedJson}
            clearAll={clearAll}
          />

          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </div>

      {/* Right Panel - Tree Visualization */}
      <div className="flex-1 relative bg-gray-50 dark:bg-gray-900">
        {parsedJson ? (
          <TreeVisualizer
            jsonData={parsedJson}
            searchQuery={searchQuery}
            isDarkMode={isDarkMode}
          />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
            Enter JSON data and click Visualize to see the tree
          </div>
        )}
      </div>

      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'dark:bg-gray-800 dark:text-white',
          duration: 3000,
        }}
      />
    </div>
  );
}

export default App;