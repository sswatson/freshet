import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import anywidget from "@anywidget/vite";

export default defineConfig({
  plugins: [svelte(), anywidget()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "../src/freshet/_static",
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: () => "dag.mjs",
    },
  },
});
