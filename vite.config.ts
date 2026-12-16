import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const copyRootAssets: Plugin = {
  name: "copy-root-assets-for-build",
  apply: "build",
  closeBundle() {
    const source = resolve(projectRoot, "assets");
    const destination = resolve(projectRoot, "dist", "assets");
    if (!existsSync(source)) return;
    mkdirSync(destination, { recursive: true });
    cpSync(source, destination, { recursive: true });
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), copyRootAssets],
  resolve: {
    alias: {
      "@": resolve(projectRoot, "src"),
    },
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    host: "0.0.0.0",
  },
  build: {
    outDir: "dist",
  },
});
