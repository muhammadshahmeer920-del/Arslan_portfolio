import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.obj', '**/*.stp', '**/*.pdf'],
  build: {
    chunkSizeWarningLimit: 1200,
  },
});
