import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : le site fonctionne depuis n'importe quel dossier d'hébergement.
export default defineConfig({
  plugins: [react()],
  base: './',
})
