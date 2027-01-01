import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  // ahaveri.com is served by Netlify from the root; GitHub Pages serves this
  // repository from a folder named after it.
  base: process.env.NETLIFY ? "/" : "/AHA4/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
