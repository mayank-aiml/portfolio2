import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  publicDir: path.resolve(__dirname, "../Assets"),
  resolve: {
    alias: {
      "@personal": path.resolve(__dirname, "../Personal Information"),
      "@assets": path.resolve(__dirname, "../Assets"),
    },
  },
  server: {
    port: 5173,
    fs: {
      // Allow importing editable config from ../Personal Information
      allow: [".."],
    },
  },
});
