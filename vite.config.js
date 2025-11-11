import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      devOptions: { enabled: true },
      workbox: {
        // 通知用sw.jsをワークボックスに組み込む
        runtimeCaching: [],
      },
      manifest: {
        name: 'Push Notification PWA',
        short_name: 'PWA Push',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0078d7',
        icons: []
      }
    })
  ]
});
