import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// The app is served from this path on GitHub Pages.
const base = '/ToDoListe/'

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
  registerType: 'autoUpdate',
  devOptions: {
    enabled: true
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,ico,png,svg}']
  },
  manifest: {
    name: 'Einkaufsliste',
    short_name: 'Einkaufsliste',
    lang: 'de',
    start_url: base,
    scope: base,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: `${base}einkaufswagen-192.png`,
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: `${base}einkaufswagen-512.png`,
        sizes: '512x512',
        type: 'image/png'
      }
    ]
  }
}) 
  ]
})  
