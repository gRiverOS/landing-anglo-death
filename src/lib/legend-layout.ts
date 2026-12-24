import { LEGEND, PANEL } from '../config';

export interface LegendLayout {
  primarySize: number;
  secondarySize: number;
  /** Línea base de cada renglón. */
  baselines: number[];
  width: number;
  height: number;
}

/**
 * Calcula la leyenda en milímetros (el viewBox del panel es 800 × 1000).
 *
 * La línea secundaria más larga ocupa todo el ancho disponible y la principal
 * una fracción de él (`primaryFill`); el espacio entre renglones completa la altura objetivo. La altura se mide
 * entre el tope de las mayúsculas del primer renglón y la base del último, así
 * que el centrado vertical es el que se ve, no el de la caja tipográfica.
 */
export function layoutLegend(
  marginCm: number,
  scale: number,
  widest: { primary: number; secondary: number } = LEGEND.metrics,
): LegendLayout {
  const side = Math.max(LEGEND.minSideMargin, marginCm);
  const available = Math.min(LEGEND.maxWidth, PANEL.width - 2 * side) * 10;
  const width = available * scale;
  const height = LEGEND.height * 10 * (width / (LEGEND.maxWidth * 10));

  const primarySize = (width * LEGEND.primaryFill) / widest.primary;
  const secondarySize = width / widest.secondary;
  const caps = LEGEND.lines.map(
    (line) => (line.primary ? primarySize : secondarySize) * LEGEND.metrics.capHeight,
  );
  // Más aire junto a las líneas principales: por peso y porque su coma baja más.
  const gaps = LEGEND.lines
    .slice(0, -1)
    .map((line, i) => (line.primary || LEGEND.lines[i + 1].primary ? 1.4 : 1));
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  const gapUnit = (height - sum(caps)) / sum(gaps);

  let y = (PANEL.height * 10 - height) / 2;
  const baselines = caps.map((cap, i) => {
    const baseline = y + cap;
    y = baseline + (gaps[i] ?? 0) * gapUnit;
    return baseline;
  });
  return { primarySize, secondarySize, baselines, width, height };
}
