import { CONTROLS, LEGEND, PANEL } from '../config';
import { layoutLegend } from '../lib/legend-layout';

type Mode = 'gallery' | 'technical';

const root = document.documentElement;
const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const inputs = {
  pictogram: byId<HTMLInputElement>('pictogram'),
  margin: byId<HTMLInputElement>('margin'),
  text: byId<HTMLInputElement>('text'),
};
const themeButton = byId<HTMLButtonElement>('theme');
const textureButton = byId<HTMLButtonElement>('texture');
const fullscreenButton = byId<HTMLButtonElement>('fullscreen');
const toolbar = byId('toolbar');
const printDialog = byId<HTMLDialogElement>('print-dialog');
const legendLines = [...document.querySelectorAll<SVGTextElement>('.legend-line')];

/* ── Leyenda ── */

/** Ancho en em de la línea más larga de cada nivel, con la fuente en uso. */
function measureLegend() {
  const widest = { primary: 0, secondary: 0 };
  legendLines.forEach((node, i) => {
    const level = LEGEND.lines[i].primary ? 'primary' : 'secondary';
    const ems = node.getComputedTextLength() / parseFloat(getComputedStyle(node).fontSize);
    widest[level] = Math.max(widest[level], ems);
  });
  return widest.primary && widest.secondary ? widest : LEGEND.metrics;
}
let widest: { primary: number; secondary: number } = LEGEND.metrics;

/* ── Medidas ── */

const format = (n: number) => n.toLocaleString('es-CL', { maximumFractionDigits: 1 });

function setLabels(name: string, text: string) {
  document.querySelectorAll(`[data-label="${name}"]`).forEach((el) => (el.textContent = text));
}

function update() {
  const margin = inputs.margin.valueAsNumber;
  // El pictograma no puede invadir los márgenes: al subirlos, baja su máximo.
  inputs.pictogram.max = String(PANEL.width - 2 * margin);
  const pictogram = inputs.pictogram.valueAsNumber;
  const text = inputs.text.valueAsNumber;
  const legend = layoutLegend(margin, text / 100, widest);

  root.style.setProperty('--pictogram', String(pictogram));
  root.style.setProperty('--margin', String(margin));
  root.style.setProperty('--legend-w', String(legend.width / 10));
  root.style.setProperty('--legend-h', String(legend.height / 10));

  legendLines.forEach((node, i) => {
    const size = LEGEND.lines[i].primary ? legend.primarySize : legend.secondarySize;
    node.setAttribute('font-size', size.toFixed(2));
    node.setAttribute('y', legend.baselines[i].toFixed(2));
  });

  byId('pictogram-output').textContent = `${pictogram} cm`;
  byId('margin-output').textContent = `${margin} cm`;
  byId('text-output').textContent = `${text} %`;
  setLabels('pictogram', `${pictogram} cm`);
  setLabels('margin', `${margin} cm`);
  setLabels('text-box', `${format(legend.width / 10)} × ${format(legend.height / 10)} cm`);
}

function setTexture(on: boolean) {
  root.dataset.texture = on ? 'on' : 'off';
  textureButton.setAttribute('aria-pressed', String(on));
}

/** El tema queda en la URL, para poder compartir la versión oscura. */
function setTheme(dark: boolean) {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
  const url = new URL(location.href);
  if (dark) url.searchParams.set('theme', 'dark');
  else url.searchParams.delete('theme');
  history.replaceState(null, '', url);
  byId<HTMLAnchorElement>('about').search = dark ? '?theme=dark' : '';
}

function reset() {
  // El margen primero: de él depende el máximo del pictograma.
  inputs.margin.value = String(CONTROLS.margin.value);
  inputs.text.value = String(CONTROLS.text.value);
  update();
  inputs.pictogram.value = String(CONTROLS.pictogram.value);
  update();
  setTexture(true);
}

/* ── Modos ── */

function setMode(mode: Mode) {
  root.dataset.mode = mode;
  document.querySelectorAll<HTMLElement>('[data-mode-button]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.modeButton === mode));
  });
  wake();
}

/** Muestra la barra y la vuelve a ocultar tras unos segundos sin actividad. */
let sleepTimer = 0;
function wake(ms = 2500) {
  root.toggleAttribute('data-awake', true);
  clearTimeout(sleepTimer);
  sleepTimer = window.setTimeout(() => {
    if (toolbar.matches(':hover') || printDialog.open) wake();
    else root.removeAttribute('data-awake');
  }, ms);
}

function toggleFullscreen() {
  const change = document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen();
  change.catch(() => {}); // El navegador puede negarla; la obra sigue igual.
}

/* ── Impresión ── */

/** `full`, `panels` (tres páginas) o el número de un panel. */
function setPrintScope(scope: string) {
  root.dataset.print = scope;
  let rule = document.getElementById('page-size');
  if (scope === 'full') {
    rule?.remove();
    return;
  }
  if (!rule) {
    rule = document.createElement('style');
    rule.id = 'page-size';
    document.head.append(rule);
  }
  rule.textContent = '@page { size: 800mm 1000mm; margin: 0 }';
}

/* ── Eventos ── */

Object.values(inputs).forEach((input) => input.addEventListener('input', update));
themeButton.addEventListener('click', () => setTheme(root.dataset.theme !== 'dark'));
textureButton.addEventListener('click', () => setTexture(root.dataset.texture !== 'on'));
byId('reset').addEventListener('click', reset);
document.querySelectorAll<HTMLElement>('[data-mode-button]').forEach((button) => {
  button.addEventListener('click', () => setMode(button.dataset.modeButton as Mode));
});

if (document.fullscreenEnabled) {
  fullscreenButton.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    fullscreenButton.setAttribute('aria-pressed', String(!!document.fullscreenElement));
  });
} else {
  fullscreenButton.hidden = true;
}

byId('open-print').addEventListener('click', () => {
  printDialog.returnValue = '';
  printDialog.showModal();
});
printDialog.addEventListener('close', () => {
  if (printDialog.returnValue !== 'print') return;
  const scope = new FormData(printDialog.querySelector('form')!).get('scope');
  setPrintScope(String(scope));
  window.print();
});
// Un Ctrl/Cmd + P posterior vuelve a imprimir el tríptico completo.
window.addEventListener('afterprint', () => setPrintScope('full'));

for (const event of ['pointermove', 'pointerdown', 'keydown']) {
  window.addEventListener(event, () => wake(), { passive: true });
}
window.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || printDialog.open) return;
  const key = event.key.toLowerCase();
  if (key === 'g') setMode('gallery');
  if (key === 't') setMode('technical');
  if (key === 'd') setTheme(root.dataset.theme !== 'dark');
  if (key === 'f' && document.fullscreenEnabled) toggleFullscreen();
});

new ResizeObserver(() => {
  root.style.setProperty('--bar-h', `${toolbar.offsetHeight}px`);
}).observe(toolbar);

/* ── Inicio ── */

// ?mode=technical abre en ese modo y ?theme=dark, en la versión oscura.
setTheme(root.dataset.theme === 'dark');
const params = new URLSearchParams(location.search);
setMode(params.get('mode') === 'technical' ? 'technical' : 'gallery');
wake(4000);
update();

Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 16px 'DINish Condensed'`)))
  .catch(() => {})
  .then(() => {
    widest = measureLegend();
    update();
  });
