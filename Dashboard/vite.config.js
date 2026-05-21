import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT) || 8000,
    allowedHosts: true,
  },
  preview: {
    port: Number(process.env.PORT) || 8000,
    host: '0.0.0.0',
    allowedHosts: true
  }
})
