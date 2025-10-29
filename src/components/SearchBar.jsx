import { useState, useCallback, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const RECENT_SEARCHES_KEY = 'recent-json-searches';
const MAX_RECENT_SEARCHES = 5;

const commonPaths = [
  '$.user.name',
  '$.user.address.city',
  '$.items[0].name',
  '$.items[1].price',
  '$.meta'
];

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save recent searches to localStorage
  const saveRecentSearch = useCallback((query) => {
    if (!query) return;
    
    setRecentSearches(prev => {
      const updated = [query, ...prev.filter(item => item !== query)]
        .slice(0, MAX_RECENT_SEARCHES);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Handle search input change
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchQuery(value);

    // Generate suggestions based on input
    if (value) {
      const matchingSuggestions = [
        ...commonPaths.filter(path => 
          path.toLowerCase().includes(value.toLowerCase())
        ),
        ...recentSearches.filter(path => 
          path.toLowerCase().includes(value.toLowerCase())
        )
      ];
      setSuggestions([...new Set(matchingSuggestions)]);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [setSearchQuery, recentSearches]);

  // Handle suggestion click
  const handleSuggestionClick = useCallback((suggestion) => {
    setSearchQuery(suggestion);
    saveRecentSearch(suggestion);
    setShowSuggestions(false);
    toast.success('Search path applied');
  }, [setSearchQuery, saveRecentSearch]);

  // Clear search
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  }, [setSearchQuery]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.search-container')) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col space-y-2 relative search-container">
      <label htmlFor="search" className="font-medium flex justify-between items-center">
        <span>Search by JSON Path</span>
        {searchQuery && (
          <button 
            onClick={handleClearSearch}
            className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            Clear
          </button>
        )}
      </label>
      
      <div className="relative">
        <input
          id="search"
          type="text"
          className="w-full p-2 pr-8 border rounded-lg font-mono text-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="e.g., $.user.address.city"
          onFocus={() => setShowSuggestions(true)}
        />
        {searchQuery && (
          <button
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            onClick={handleClearSearch}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && (suggestions.length > 0 || recentSearches.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
          {suggestions.length > 0 && (
            <div className="p-2">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Suggestions</div>
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className="w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          
          {recentSearches.length > 0 && !searchQuery && (
            <div className="p-2 border-t border-gray-200 dark:border-gray-700">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Recent Searches</div>
              {recentSearches.map((recent, index) => (
                <button
                  key={index}
                  className="w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  onClick={() => handleSuggestionClick(recent)}
                >
                  {recent}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-4">
        <h3 className="font-medium mb-2">Quick Path Examples:</h3>
        <div className="grid grid-cols-2 gap-2">
          {commonPaths.map((path, index) => (
            <button
              key={index}
              className="text-left text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
              onClick={() => handleSuggestionClick(path)}
            >
              {path}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        <h4 className="font-medium mb-1">Search Tips:</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Use $ to start from root</li>
          <li>Use . to access object properties</li>
          <li>Use [n] to access array elements</li>
          <li>Search is case-sensitive</li>
        </ul>
      </div>
    </div>
  );
};

export default SearchBar;