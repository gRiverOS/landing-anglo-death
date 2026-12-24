# The Maipo River, tríptico

Obra conceptual de denuncia ambiental en tres paneles: GHS09, leyenda y GHS06.
Mide 240 × 100 cm (12:5) y cada panel, 80 × 100 cm (4:5). Es un sitio Astro sin dependencias en el navegador.

## Uso

Requiere Node.js 22.23.4 o superior.

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala Astro (única vez que se necesita Internet) |
| `npm run dev` | Desarrollo en `http://localhost:4321` |
| `npm run build` | Genera el sitio en `dist/` |
| `npm run preview` | Sirve la versión compilada |
| `npm run deploy` | Compila y publica en Cloudflare |

Cada HTML de `dist/` lleva el CSS, el JS, los SVG y las fuentes adentro: `dist/index.html` se abre con doble clic, sin servidor ni conexión.

## Publicar en Cloudflare

Es un sitio estático: Cloudflare Workers sirve `dist/` tal cual, sin adaptador de Astro.

- **Desde el computador:** `npx wrangler login` (una vez) y luego `npm run deploy`. Publica en https://angloamerican.lat y `www`; el dominio se define en `wrangler.jsonc`. La dirección `workers.dev` está desactivada.
- **Desde un repositorio:** conéctalo en Workers & Pages con build `npm run build` y deploy `npx wrangler deploy`.

## Modos

- **Gallery** (tecla `G`): sólo la obra. La barra aparece al mover el puntero, tocar la pantalla o usar `Tab`, y se oculta a los 2,5 s.
- **Technical** (tecla `T`): cotas, márgenes, caja de texto y ejes. También se abre con `?mode=technical`.
- **Print**: botón «Imprimir…». Permite el tríptico, los tres paneles en páginas separadas o un solo panel.

`F` activa la pantalla completa.

### Español e inglés

Botones «EN» y «ES», tecla `L` o enlace directo con `?lang=es`. El inglés es el original y la versión inicial.
El idioma cambia la leyenda, no los controles. Se imprime la versión que esté a la vista.

### Versión oscura

Botón «Oscuro», tecla `D` o enlace directo con `?theme=dark` (se combina con `?mode=technical`).
El lienzo pasa a negro y la leyenda a `#FAFAF7`. Los pictogramas conservan su interior blanco, como exige el GHS.
Si está activa, también se imprime oscura.

## Impresión a escala real

- `@page` declara 2400 × 1000 mm (tríptico) u 800 × 1000 mm (panel). En `@media print`, 1 cm de la obra es `1cm` de CSS, sin escalado.
- En el diálogo elige «Guardar como PDF», escala 100 % y márgenes «Ninguno».
- Usa Chrome o Edge. Safari y Firefox pueden ignorar el tamaño de página. Una impresora que no admita el formato lo va a recortar o reducir: lo práctico es mandar el PDF a un taller de gran formato.
- El PDF es vectorial y RGB. Pide al taller la conversión a su perfil CMYK y una prueba del rojo `#E60012`.
- No incluye demasía (*bleed*). Si la tela va montada en bastidor, el taller debe agregarla.
- La textura no se imprime, porque la tela real ya tiene la suya.

## Buscadores

- `/sobre` y `/about` explican la obra y su contexto en español e inglés, con fuentes y fecha. Si cambia el caso, actualiza las dos páginas, `src/lib/sources.ts` y la fecha en `public/sitemap.xml`. El footer enlaza al repositorio (`SITE.repo` en `src/config.ts`); si se renombra, actualízalo ahí.
- `src/components/Head.astro` reúne título, descripción, canonical, Open Graph y datos estructurados. El dominio se define en `SITE.url` (`src/config.ts`); también aparece en `robots.txt` y `sitemap.xml`.
- `public/og.png` es la imagen al compartir (1200 × 630): una captura de Gallery Mode. Rehacerla si cambia la obra.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `src/config.ts` | Medidas, rangos de los controles y texto de la leyenda |
| `src/styles/global.css` | Colores, tipografía y layout como custom properties; modos e impresión |
| `src/lib/legend-layout.ts` | Cálculo de tamaños y líneas base de la leyenda |
| `src/lib/canvas-texture.ts` | Textura vectorial de algodón |
| `src/components/` | Pictogramas, leyenda, cotas y barra |
| `src/layouts/ContextPage.astro` | Estructura común de `/sobre` y `/about` |
| `src/scripts/triptych.ts` | Controles, modos e impresión |
| `wrangler.jsonc` | Configuración de Cloudflare |

Toda medida de la obra es un múltiplo de `--cm`, que en pantalla vale 1/240 del ancho visible y al imprimir, 1 cm.

## Decisiones de diseño

- **Separación entre paneles:** 3 × 80 cm ya suman 240 cm, así que la línea gris de 3 mm se dibuja sobre la unión y no agrega ancho.
- **Márgenes exteriores:** son el área de resguardo de cada panel. Al subirlos, baja el máximo del pictograma; sobre 8 cm también se reduce la leyenda.
- **Tamaño del texto:** el 100 % ya ocupa los 64 cm máximos, por eso el control sólo reduce.
- **Pictogramas:** SVG trazados desde las imágenes originales, con el rojo de la paleta. El interior deja ver el blanco del lienzo.

## Tipografía

DINish Condensed, basada en DIN 1451, con licencia SIL Open Font License (`src/fonts/OFL-LICENSE.txt`).

## Licencias

El código usa Apache 2.0 ([LICENSE](LICENSE)). La fuente mantiene su licencia propia, la SIL Open Font License.
Las reglas y decisiones del proyecto están en [CLAUDE.md](CLAUDE.md).
