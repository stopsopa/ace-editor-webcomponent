import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // __linked/ holds symlinks to other repositories (ai linkrepo): the watcher follows symlinks, without this it crawls all of them. build/ and cdn/ are products of the build
      ignored: ["**/__linked/**", "**/build/**", "**/cdn/**"],
    },
    fs: {
      // src/App.tsx imports ../../ace-web-component.js from the root of the repository
      allow: [".."],
    },
  },
});
