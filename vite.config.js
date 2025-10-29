import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: ['.js', '.jsx']
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'reactflow', 'dagre'],
          ui: ['@heroicons/react', 'classnames', 'react-hot-toast']
        }
      }
    }
  },
  server: {
    port: 5173,
    host: true
  }
});