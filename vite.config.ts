import { defineConfig } from 'vite'
import wasm from 'vite-plugin-wasm'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { readFileSync } from 'fs'

const { version } = JSON.parse(readFileSync('./package.json', 'utf-8')) as { version: string }

export default defineConfig({
  plugins: [
    tailwindcss(),
    wasm(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Calcite',
        short_name: 'Calcite',
        description: 'Scientific calculator with unit conversions',
        theme_color: '#a07530',
        background_color: '#1e1b17',
        display: 'standalone',
        start_url: '/',
        id: '/',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: 'favicon.ico',
            sizes: 'any',
            type: 'image/x-icon',
          },
        ],
      },
      workbox: {
        // Precache all JS, CSS, HTML, WASM, and image assets
        globPatterns: ['**/*.{js,css,html,svg,png,wasm,webmanifest}'],
        // The Numbat WASM is larger than Workbox's 2 MiB default
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [
          {
            // Current ECB rates when online; the last ones (the date is shown)
            // when offline or when the network is slow
            urlPattern: /\/ecb-rates\.xml$/,
            handler: 'NetworkFirst',
            options: { cacheName: 'exchange-rates', networkTimeoutSeconds: 3 },
          },
        ],
      },
    }),
  ],
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  base: process.env['VITE_BASE_URL'] ?? '/',
  resolve: {
    alias: {
      'numbat-wasm': resolve('numbat-wasm-pkg/numbat_wasm.js'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
  },
})
