import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: "build",
    // By default Vite builds for Safari 16.4 and newer and keeps syntax like "??=".
    // Safari on iOS older than 14 cannot parse it and shows a blank page.
    target: "es2017",
  },
});
