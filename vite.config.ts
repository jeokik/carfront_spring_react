// vite.config.ts 
// import { defineConfig } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
// setupFiles: ['./src/testSetup.ts'],
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
