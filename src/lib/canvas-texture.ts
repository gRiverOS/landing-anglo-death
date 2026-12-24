/** Lado del mosaico de tela, en cm. */
export const TEXTURE_TILE_CM = 24;

/**
 * Tela de algodón como SVG vectorial: trama y urdimbre de hilos de 3 mm con
 * grosor y opacidad irregulares. La semilla es fija para que cada build sea igual.
 */
export function canvasTexture(color: string): string {
  const size = TEXTURE_TILE_CM * 10;
  const thread = 3;
  let seed = 1451;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  let lines = '';
  for (let i = 0; i < size / thread; i++) {
    const at = i * thread + thread / 2;
    const offset = (i % 2) * thread;
    for (const vertical of [false, true]) {
      const d = vertical ? `M${at} 0V${size}` : `M0 ${at}H${size}`;
      const width = (1.6 + random() * 1.2).toFixed(2);
      const over = (0.022 + random() * 0.02).toFixed(3);
      const base = (random() * 0.01).toFixed(3);
      const dash = vertical ? offset : thread - offset;
      lines +=
        `<path d="${d}" stroke-width="${width}" opacity="${base}"/>` +
        `<path d="${d}" stroke-width="${width}" opacity="${over}" stroke-dasharray="${thread}" stroke-dashoffset="${dash}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><g stroke="${color}" fill="none">${lines}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
