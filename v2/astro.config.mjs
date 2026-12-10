// Portafolio v2. Se publica dentro del sitio actual en /v2:
// el build deja los archivos en ../public/v2 y build.mjs los copia a dist/.
import { defineConfig } from "astro/config";

// PREVIEW=1 compila una copia para revisar el diseño sin publicarlo (npm run preview:v2).
const preview = process.env.PREVIEW === "1";

export default defineConfig({
  site: "https://ali-rayo-cv.vercel.app",
  base: preview ? "/" : "/v2",
  outDir: preview ? "../.preview-v2" : "../public/v2",
  trailingSlash: "ignore",
  build: { assets: preview ? "assets" : "_assets", inlineStylesheets: preview ? "always" : "auto" },
});
