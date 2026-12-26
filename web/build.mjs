// Production build entry — see dev.mjs for the matching dev server.
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

await build({
  configFile: false,
  root: process.cwd(),
  plugins: [react(), tailwindcss()],
})
