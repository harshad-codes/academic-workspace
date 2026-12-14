import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Academic AI is a single-page React application served by the Vite dev server.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    // Bind mounts on Linux hosts do not always emit file events; polling keeps
    // hot reload working inside containers.
    watch: { usePolling: true, interval: 400 },
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
});
