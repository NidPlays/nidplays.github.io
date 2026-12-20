import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { appPages } from './apps.ts'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), appPages()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        legacy: resolve(__dirname, 'legacy/index.html'),
        resume: resolve(__dirname, 'resume/index.html'),
      },
    },
  },
})
