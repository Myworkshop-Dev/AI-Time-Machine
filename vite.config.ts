import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Set BASE_PATH when the site is served from a sub-path instead of the domain root.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  worker: { format: 'es' },
  // Listen on IPv4 so http://localhost:5173 works in every browser on Windows.
  server: { host: '127.0.0.1' },
})
