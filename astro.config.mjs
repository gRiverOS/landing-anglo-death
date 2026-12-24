import { defineConfig } from 'astro/config';

// Todo (CSS, JS y fuentes) queda incrustado en un único dist/index.html,
// que se puede abrir con doble clic (file://) y sin conexión.
export default defineConfig({
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 1024 * 1024 } },
});
