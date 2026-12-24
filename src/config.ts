/** Medidas de la obra. Todo está en centímetros reales salvo que se indique otra cosa. */
export const ARTWORK = { width: 240, height: 100 };
export const PANEL = { width: 80, height: 100 };

/** Valores originales de los controles y sus rangos. */
export const CONTROLS = {
  pictogram: { value: 40, min: 20, step: 1 },
  margin: { value: 5, min: 0, max: 25, step: 1 },
  text: { value: 100, min: 50, max: 100, step: 1 },
};

export const LEGEND = {
  maxWidth: 64,
  height: 44,
  minSideMargin: 8,
  /** Fracción del ancho que ocupa la línea principal más larga. */
  primaryFill: 0.94,
  /** `primary` marca las líneas de mayor tamaño y peso. */
  lines: [
    { text: 'ANGLO AMERICAN,', primary: true },
    { text: 'A MULTINATIONAL MINING COMPANY,', primary: false },
    { text: 'CONTAMINATED', primary: false },
    { text: 'THE MAIPO RIVER', primary: true },
    { text: 'BY SPILLING TOXIC COMPOUNDS,', primary: false },
    { text: 'CAUSING', primary: false },
    { text: 'ENVIRONMENTAL DAMAGE.', primary: false },
  ],
  /**
   * Métricas de DINish Condensed en em: ancho de la línea más larga de cada
   * nivel y altura de las mayúsculas. Definen el HTML inicial; el navegador
   * vuelve a medir los anchos con la fuente realmente cargada.
   */
  metrics: { primary: 6.166, secondary: 12.395, capHeight: 0.6904 },
};
