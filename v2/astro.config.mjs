// Portafolio v2. Se publica dentro del sitio actual en /v2:
// el build deja los archivos en ../public/v2 y build.mjs los copia a dist/.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ali-rayo-cv.vercel.app",
  base: "/v2",
  outDir: "../public/v2",
  trailingSlash: "ignore",
  build: { assets: "_assets" },
});
