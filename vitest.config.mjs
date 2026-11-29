import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
export default defineConfig({
  plugins: [react()],
  // Komponen proyek ini berekstensi .js tetapi berisi JSX: minta Vitemembacanya sebagai JSX
  oxc: { lang: "jsx", include: /\.(js|jsx)$/, exclude: /node_modules/ },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) }, // sama dengan jsconfig.json
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.mjs"],
    coverage: { provider: "v8", include: ["lib/**", "components/**", "context/**", "hooks/**"] },
  },
});
