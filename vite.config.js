import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/sb': {
        target: 'https://bfyelihmyagrxvnplsyb.supabase.co',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/sb/, ''),
      },
    },
  },
})