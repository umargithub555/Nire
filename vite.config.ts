import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // allows LAN and external access
    port: 5173,
    allowedHosts: [
      'c712eaf04327.ngrok-free.app', // your ngrok URL
      '.ngrok-free.app',             // allow all ngrok subdomains
    ],
  },
})
