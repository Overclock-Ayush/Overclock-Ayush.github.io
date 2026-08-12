import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration.
// If deploying to GitHub Pages at https://<username>.github.io/<repo>/,
// set `base` below to '/<repo>/'. For a user/organization page
// (https://<username>.github.io/) or a custom domain, leave it as '/'.
export default defineConfig({
  plugins: [react()],
  base: '/ayush-dev/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
