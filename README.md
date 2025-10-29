# JSON Tree Visualizer

A responsive web app that visualizes JSON data as a hierarchical tree using React and React Flow, with features like JSON validation, path-based search, node highlighting, and dark mode support.

## Features

- 🌳 Interactive JSON tree visualization
- ✨ Real-time JSON validation
- 🔍 Search by JSON path
- 🎯 Node highlighting and auto-centering
- 🌓 Dark/Light theme support
- 📋 Sample JSON loading
- 🔄 Clear/Reset functionality
- 🎨 Color-coded node types (objects, arrays, primitives)
- 🖱️ Pan and zoom controls

## Technology Stack

- React + TypeScript
- Vite (build tool)
- React Flow (tree visualization)
- Tailwind CSS (styling)
- react-hot-toast (notifications)

## Getting Started

### Prerequisites

- Node.js >= 16
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   cd json-tree-visualizer
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

### JSON Input

1. Paste your JSON in the textarea on the left panel
2. Click "Visualize" to generate the tree
3. Use "Load Sample" to see an example
4. Click "Clear All" to reset

### Searching

Use JSON path expressions in the search box to find and highlight nodes:

- Simple paths: `$.user.name`
- Array access: `items[0].price`
- Root level: `$.meta`

### Supported Path Syntax

- Dot notation: `$.user.address.city`
- Array indexing: `items[0].name`
- Root object: `$.meta`

### Theme Toggle

Click the sun/moon icon to switch between light and dark themes.

## Sample JSON

```json
{
  "user": {
    "id": 101,
    "name": "Priya",
    "active": true,
    "address": {
      "street": "MG Road",
      "city": "Bengaluru",
      "zip": "560001"
    },
    "phones": ["+91-9000000000", "+91-9000000001"]
  },
  "items": [
    {"id": "p1", "name": "Notebook", "price": 12.5},
    {"id": "p2", "name": "Pen", "price": 1.2}
  ],
  "meta": null
}
```

## Development

### Project Structure

```
src/
  components/
    TreeVisualizer.tsx    // React Flow visualization
    CustomNode.tsx        // Custom node component
  utils/
    jsonUtils.ts         // JSON parsing and path utilities
  App.tsx               // Main application
  index.css            // Global styles
```

### Building for Production

```bash
npm run build
```

## License

MIT

## Acknowledgments

- React Flow for the visualization library
- Tailwind CSS for the styling framework
"# Frontend_apiwiz" 
"# Frontend_apiwiz" 
