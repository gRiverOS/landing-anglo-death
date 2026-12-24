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
  /** Renglones de mayor tamaño y peso. Valen para todos los idiomas. */
  primary: [true, false, false, true, false, false, false],
  /** El inglés es el original; el español mantiene sus siete renglones. */
  text: {
    en: [
      'ANGLO AMERICAN,',
      'A MULTINATIONAL MINING COMPANY,',
      'CONTAMINATED',
      'THE MAIPO RIVER',
      'BY SPILLING TOXIC COMPOUNDS,',
      'CAUSING',
      'ENVIRONMENTAL DAMAGE.',
    ],
    es: [
      'ANGLO AMERICAN,',
      'UNA MULTINACIONAL MINERA,',
      'CONTAMINÓ',
      'EL RÍO MAIPO',
      'AL DERRAMAR COMPUESTOS TÓXICOS,',
      'CAUSANDO',
      'DAÑO AMBIENTAL.',
    ],
  },
  /** Altura de las mayúsculas de DINish Condensed, en em. */
  capHeight: 0.6904,
  /**
   * Ancho en em de la línea más larga de cada nivel. Define el HTML inicial; el
   * navegador vuelve a medirlo con la fuente realmente cargada.
   */
  widest: {
    en: { primary: 6.166, secondary: 12.395 },
    es: { primary: 6.166, secondary: 12.761 },
  },
};

export const SITE = {
  url: 'https://angloamerican.lat',
  repo: 'https://github.com/gRiverOS/landing-anglo-death',
  name: 'The Maipo River',
  description:
    'Tríptico de protesta sobre Anglo American y la contaminación del agua en Santiago de Chile. Obra independiente, sin relación con la empresa.',
  imageAlt:
    'Tríptico: pictograma de peligro ambiental, leyenda sobre Anglo American y el río Maipo, y pictograma de toxicidad aguda',
};

/** Datos estructurados de la obra (schema.org). */
export const ARTWORK_JSON_LD = {
  '@type': 'VisualArtwork',
  name: SITE.name,
  description: SITE.description,
  url: `${SITE.url}/`,
  image: `${SITE.url}/og.png`,
  artform: 'Tríptico',
  dateCreated: '2026',
  inLanguage: 'en',
  width: { '@type': 'Distance', name: `${ARTWORK.width} cm` },
  height: { '@type': 'Distance', name: `${ARTWORK.height} cm` },
  about: ['Contaminación del agua', 'Anglo American', 'Río Maipo', 'Río Mapocho', 'Los Bronces'],
};

export type Lang = keyof typeof LEGEND.text;
export const LANGS = Object.keys(LEGEND.text) as Lang[];
