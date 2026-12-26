import { createServer } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath } from "node:url"
import path from "node:path"
const rootDir = path.dirname(fileURLToPath(import.meta.url))
const local = (p) => path.join(rootDir, ".vite-local", p)
const alias = [
  { find: /^react\/jsx-dev-runtime$/, replacement: local("react/jsx-dev-runtime.js") },
  { find: /^react\/jsx-runtime$/, replacement: local("react/jsx-runtime.js") },
  { find: /^react-dom\/client$/, replacement: local("react-dom/cjs/react-dom-client.development.js") },
  { find: /^react-dom$/, replacement: local("react-dom/cjs/react-dom.development.js") },
  { find: /^react$/, replacement: local("react/cjs/react.development.js") },
  { find: /^lucide-react$/, replacement: local("lucide-react/dist/esm/lucide-react.js") },
]
const server = await createServer({ configFile: false, root: rootDir, resolve: { alias }, optimizeDeps: { exclude: ["react", "react-dom", "lucide-react"] }, plugins: [react(), tailwindcss()], server: { port: 5173, host: true } })
try { await server.listen(); server.printUrls() } catch (e) { console.error("ERR", e.message); process.exit(1) }
