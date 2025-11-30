// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

import path, { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'


const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
export default defineConfig({


  
    
    plugins: [react(), tailwindcss()],
    resolve: {
      alias:{
        '@': path.resolve(__dirname, 'src'),
      },
    }, server: {
      host: true,           // escucha en 0.0.0.0 (todas las interfaces)
      port: 5173,           // opcional, fija puerto
      // opcional: si vas a usar túnel HTTPS y quieres HMR
      // hmr: { protocol: 'wss', clientPort: 443 }
    }
   
  
  
})
