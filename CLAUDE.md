# The Maipo River, tríptico

Memoria del proyecto para sesiones futuras. El uso y la estructura están en `README.md`; aquí van las reglas y los porqués.

## Qué es

Obra conceptual de denuncia ambiental, 240 × 100 cm, en tres paneles de 80 × 100 cm: GHS09, leyenda y GHS06.
Sitio Astro estático con la obra (`/`) y su contexto en español (`/sobre`) e inglés (`/about`), publicado en Cloudflare.

## Reglas que no se rompen

- La leyenda original es la inglesa, literal, con su puntuación y sus siete renglones. La española conserva renglones, jerarquía y caja de 64 × 44 cm. Se ve una a la vez y el panel central no lleva nada más.
- Los tres paneles miden exactamente lo mismo. `--art-w` se redondea a múltiplos de 12 px por eso.
- Los pictogramas son cuadrados, comparten eje horizontal y no se deforman ni se invierten.
- Paleta: rojo `#E60012`, negro `#000000`, lienzo `#FAFAF7`, separación `#D1D1D1`. El muro oscuro `#2E2E2E` es la única adición.
- Funciona sin conexión y por `file://`: nada de CDN, fuentes remotas ni assets fuera del HTML. No quitar `inlineStylesheets` ni `assetsInlineLimit`.
- Gallery Mode muestra sólo la obra. La barra aparece con actividad y se oculta sola.
- Imprimir es a escala real, 1 cm = `1cm`, sin escalado.

- En `/sobre` y `/about`, que deben decir lo mismo, cada hecho lleva fuente y las acusaciones en trámite se presentan como tales, con la versión de la empresa. Las mediciones son del San Francisco y el Mapocho. Al 24-12-2026 ninguna fuente confirma que el derrame llegara al Maipo o a su humedal: escribirlo como riesgo («podría») hasta tener una medición publicada.
- El título, la descripción y `/sobre` dejan claro que el sitio es independiente de Anglo American. El dominio lleva su nombre, así que no quitarlo.

## Decisiones

- **Unidad única:** toda medida de la obra es un múltiplo de `--cm`. No usar px dentro de los paneles; las cotas sí usan px para leerse a cualquier tamaño.
- **Separación:** 3 × 80 ya suma 240, así que la línea va sobre la unión y no ocupa ancho.
- **Márgenes de 5 cm:** área de resguardo por panel. Limitan el pictograma y, sobre 8 cm, también la leyenda.
- **Texto al 100 %:** ya ocupa el máximo de 64 cm, por eso el control sólo reduce.
- **Aire junto a las líneas principales:** la coma de «AMERICAN,» chocaba con el renglón siguiente. Revisarla si se cambian fuente o tamaños.
- **Fuente:** DINish Condensed (basada en DIN 1451, OFL). Si se cambia, actualizar `LEGEND.widest` y `LEGEND.capHeight` en `src/config.ts`.
- **Pictogramas:** trazados desde los PNG originales; el GHS09 se rehízo con nodos limpios. Las rutas están en `Pictogram.astro`.
- **Versión oscura:** lienzo negro y leyenda clara. El interior de los pictogramas sigue blanco, como define el GHS.
- **Textura:** sólo en pantalla; la tela impresa ya tiene la suya.
- **Sin exportador de PDF:** se quitó a pedido; queda el botón «Imprimir…».

## Verificar un cambio

1. `npm run build` y abrir `dist/index.html` con doble clic.
2. Gallery y Technical, claro y oscuro (`?theme=dark&mode=technical`).
3. 1440 × 900, 375 × 812 y 812 × 375: la barra no tapa la obra y las cotas no se enciman.
4. Controles en sus extremos y luego «Restablecer».
5. Guardar como PDF desde Chrome: una página de 2400 × 1000 mm.

## Publicación

El dominio raíz usa una ruta del Worker, no `custom_domain`, porque al conectarlo conservaba un registro `A` con proxy. Si se borra ese registro, cambiar la ruta a `custom_domain` en el mismo momento, o el sitio deja de resolver.

`npm run deploy` publica en Cloudflare Workers y deja el sitio visible para cualquiera. No ejecutarlo sin confirmación explícita.
