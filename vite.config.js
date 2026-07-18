import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import viteCompression from 'vite-plugin-compression'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Gera versões pré-comprimidas (.br e .gz) dos assets de texto.
    // Se o host servir esses arquivos, a transferência cai ~70-80% sem
    // custo de CPU em runtime. Não altera nada visualmente.
    viteCompression({ algorithm: 'brotliCompress', ext: '.br', threshold: 1024 }),
    viteCompression({ algorithm: 'gzip', ext: '.gz', threshold: 1024 }),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Pré-cacheia só assets leves (JS/CSS/HTML/SVG/fontes/imagens).
        // Vídeos e imagens pesadas ficam no cache de runtime (abaixo) p/ não
        // forçar download de tudo no primeiro acesso.
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,avif,woff2}'],
        // Cache de runtime: imagens/vídeos/fontes servidos sob demanda
        runtimeCaching: [
          {
            urlPattern: ({ request }) =>
              ['image', 'video', 'font'].includes(request.destination),
            handler: 'CacheFirst',
            options: {
              cacheName: 'assets-cache',
              rangeRequests: true, // necessário p/ streaming de vídeo
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
  // Cabeçalhos de segurança no dev/preview — espelham os do vercel.json
  // (produção). Melhora as auditorias de Best Practices do Lighthouse local.
  // Obs: a CSP em si vem da <meta> no index.html (vale em dev e produção).
  server: {
    port: 5173,
    open: true,
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
  preview: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
  build: {
    // Minify com esbuild (padrão Vite 5) — rápido e eficiente
    minify: 'esbuild',
    // Separar chunks grandes para melhor cache
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react':  ['react', 'react-dom'],
          'vendor-motion': ['framer-motion'],
          // cobe: import dinâmico no componente — Vite cria o chunk automaticamente
          // @splinetool: removido (substituído por vídeo)
        },
      },
    },
  },
})
