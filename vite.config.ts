import { defineConfig, Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// Resolves Figma Make-specific virtual modules so the app runs locally
const figmaStubPlugin: Plugin = {
  name: 'figma-stub',
  resolveId(id) {
    if (id === 'figma:foundry-client-api') return '\0figma:foundry-client-api'
    if (id.startsWith('figma:asset/')) {
      return path.resolve(__dirname, 'assets', path.basename(id.slice('figma:asset/'.length)))
    }
  },
  load(id) {
    if (id === '\0figma:foundry-client-api') return 'export default {};'
  },
}

export default defineConfig({
  plugins: [
    figmaStubPlugin,
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
