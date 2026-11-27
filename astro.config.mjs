import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Si sigues publicando en GitHub Pages bajo /Club-Deportivo-Villa-El-Lago-12/,
// descomenta `site` y `base`. Todos los enlaces e imágenes locales usan BASE_URL.
export default defineConfig({
  // site: "https://krishnamapa20242024.github.io",
  // base: "/Club-Deportivo-Villa-El-Lago-12",
  vite: { plugins: [tailwindcss()] },
});
