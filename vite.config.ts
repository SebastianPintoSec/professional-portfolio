import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/professional-portfolio/',
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    cssMinify: false,
  },
})
