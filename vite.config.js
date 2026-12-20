import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration - nothing special, just enables React support
export default defineConfig({
  plugins: [react()],
});
