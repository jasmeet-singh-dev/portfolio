import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Relative base: the built site works from any sub-path, such as https://<user>.github.io/portfolio/.
export default defineConfig({
  base: "./",
  plugins: [react()],
  // Without this, the address 127.0.0.1 fails on computers where "localhost" means IPv6.
  server: { host: "127.0.0.1" },
  preview: { host: "127.0.0.1" },
  // three.js is one large file. It loads after the page, so it does not delay it.
  build: { chunkSizeWarningLimit: 700 },
  test: {
    environment: "node",
  },
});
