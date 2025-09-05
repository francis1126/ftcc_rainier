import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // 👈 makes asset paths relative so Firebase can serve them
  plugins: [react()],
  build: {
    outDir: 'dist', // 👈 matches your firebase.json "public": "dist"
  },
})
