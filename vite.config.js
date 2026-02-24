import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/clinic/",
  plugins: [react()],
  server: {
    proxy: {
      '/send-booking': {
        target: 'https://clinic-gq5n.onrender.com',
        changeOrigin: true,
      }
    }
  }
})
