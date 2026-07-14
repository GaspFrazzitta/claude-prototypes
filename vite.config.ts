import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

// This project is ESM ("type": "module" in package.json), where __dirname
// simply doesn't exist as a global — it's a CommonJS-only concept. Using
// it directly isn't just a missing-types problem (TS2304); it would also
// fail at actual runtime. Deriving it from import.meta.url is the
// standard ESM-safe equivalent.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
