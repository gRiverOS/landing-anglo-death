import { defineConfig } from 'astro/config';

// CSS, JS y fuentes quedan incrustados en cada HTML de dist/, que se puede abrir con doble clic (file://) y sin conexión.
export default defineConfig({
  devToolbar: { enabled: false },
  // El modo por defecto borra el espacio entre un texto y el enlace de la línea siguiente
  compressHTML: true,
  // sobre.html en vez de sobre/index.html, para que los enlaces sirvan en file://
  build: { inlineStylesheets: 'always', format: 'file' },
  vite: { build: { assetsInlineLimit: 1024 * 1024 } },
});
