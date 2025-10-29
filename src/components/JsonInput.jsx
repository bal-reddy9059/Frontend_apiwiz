import { useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { isValidJson } from '../utils/jsonUtils';

const JsonInput = ({ jsonInput, setJsonInput, setParsedJson, clearAll }) => {
  // Load sample JSON
  const loadSample = useCallback(() => {
    const sampleJson = {
      "user": {
        "name": "Rahul",
        "age": 25,
        "address": {
          "city": "Hyderabad",
          "zip": "500001"
        }
      },
      "items": [
        { "id": 1, "name": "Pen", "price": 10.5 },
        { "id": 2, "name": "Book", "price": 50 }
      ],
      "meta": null
    };
    const formatted = JSON.stringify(sampleJson, null, 2);
    setJsonInput(formatted);
  }, [setJsonInput]);

  // Handle JSON visualization
  const handleVisualize = useCallback(() => {
    if (!jsonInput.trim()) {
      toast.error('Please enter JSON data');
      return;
    }

    try {
      if (!isValidJson(jsonInput)) {
        throw new Error('Invalid JSON format');
      }
      setParsedJson(jsonInput);
      toast.success('JSON visualized successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Invalid JSON format');
    }
  }, [jsonInput, setParsedJson]);

  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <button 
          onClick={loadSample}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors dark:bg-blue-600 dark:hover:bg-blue-700"
        >
          Load Sample
        </button>
        <button 
          onClick={clearAll}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors dark:bg-gray-600 dark:hover:bg-gray-700"
        >
          Clear All
        </button>
      </div>

      <div className="flex flex-col space-y-2">
        <label htmlFor="jsonInput" className="font-medium">
          JSON Input
        </label>
        <textarea
          id="jsonInput"
          className="flex-1 p-2 border rounded-lg font-mono text-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 dark:text-white"
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste your JSON here..."
          rows={15}
        />
      </div>

      <button 
        onClick={handleVisualize} 
        className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors dark:bg-green-600 dark:hover:bg-green-700"
      >
        Visualize
      </button>
    </div>
  );
};

export default JsonInput;