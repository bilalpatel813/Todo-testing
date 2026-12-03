import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Proxies /api to Django in dev, so no CORS setup is needed.
// Change the target if your Django server runs elsewhere.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
});
