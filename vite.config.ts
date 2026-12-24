import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from '@crxjs/vite-plugin'

export default defineConfig({
  plugins: [
    react(),
    crx({
      manifest: {
        manifest_version: 3,
        name: 'RoleCheck',
        version: '0.1.0',
        permissions: ['sidePanel', 'storage', 'scripting'],
        host_permissions: ['https://*.jobberman.com/*', 'https://wellfound.com/*', 'https://himalayas.app/*', 'https://jobicy.com/*', 'https://generativelanguage.googleapis.com/*'],
        action: { default_title: 'Open RoleCheck' },
        side_panel: { default_path: 'index.html' },
        background: { service_worker: 'src/background.ts', type: 'module' },
      },
    }),
  ],
})





