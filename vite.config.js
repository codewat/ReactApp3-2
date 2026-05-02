import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// No proxy needed — Firebase is called directly from the browser SDK
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
})
