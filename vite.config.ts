
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",

  plugins: [react()],

  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: [
      ".ngrok-free.dev",
      ".ngrok-free.app",
    ],
  },

  build: {
    target: "es2020",
    chunkSizeWarningLimit: 600,
  },
});
