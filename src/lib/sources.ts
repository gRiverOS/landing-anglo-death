/** Fuentes citadas en /sobre y /about. `date` es null si la página no la muestra; `work` acredita autoría y título. */
export const SOURCES = [
  {
    id: 'emol',
    name: 'Emol',
    date: '2026-12-20',
    url: 'https://www.emol.com/noticias/Nacional/2026/12/20/1220518/bronces-anglo-american-investigacion-fiscalizacion.html',
  },
  {
    id: 'forbes',
    name: 'Forbes Chile',
    date: '2026-12-19',
    url: 'https://forbes.cl/sostenibilidad/2026-12-19/justicia-ordena-paralizacion-de-10-dias-a-mina-los-bronces-de-anglo-american-por-contaminacion-del-rio-mapocho/',
  },
  {
    id: 'aljazeera',
    name: 'Al Jazeera',
    date: '2026-12-21',
    url: 'https://aljazeera.com/news/2026/12/21/copper-mine-in-chile-still-spilling-contaminated-water-into-river',
  },
  {
    id: 'biobio',
    name: 'BioBioChile',
    date: '2026-12-23',
    url: 'https://biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/23/ni-las-sanciones-la-apuraron-21-anos-sin-resolver-el-drenaje-acido-de-anglo-american-en-los-bronces.shtml',
  },
  {
    id: 'latercera',
    name: 'La Tercera',
    date: '2026-12-22',
    url: 'https://www.latercera.com/nacional/noticia/ministra-chomali-remarca-que-la-situacion-todavia-no-esta-controlada-en-los-bronces-hasta-anoche-tarde-todavia-seguia-un-pequeno-flujo/',
  },
  {
    id: 'duplos',
    name: 'Duplos',
    date: '2026-12-19',
    url: 'https://duplos.cl/actualidad/derrame-mapocho-fauna-contaminacion-rio-maipo-desembocadura-mar/295930/2026/12/19/',
  },
  {
    id: 'biobioMaipo',
    name: 'BioBioChile',
    date: '2026-12-17',
    url: 'https://www.biobiochile.cl/noticias/nacional/region-de-valparaiso/2026/12/17/mundaca-alerta-por-contaminacion-asociada-a-derrame-de-los-bronces-y-exige-tomar-muestras-en-rio-maipo.shtml',
  },
  {
    id: 'desconcierto',
    name: 'El Desconcierto',
    date: '2024-08-28',
    url: 'https://eldesconcierto.cl/2024/08/29/revelan-que-rio-maipo-del-que-bebe-santiago-esta-saturado-de-zinc-cloruro-y-otros-6-contaminantes',
  },
  {
    id: 'cosmos',
    name: 'Fundación Cosmos',
    date: null,
    url: 'https://fundacioncosmos.cl/proyecto/santuario-humedal-rio-maipo/',
  },
  {
    id: 'uc',
    name: 'Universidad Católica',
    date: null,
    url: 'https://www.uc.cl/academia-en-los-medios/la-crisis-hidrica-esta-redefiniendo-la-seguridad-del-agua-en-la-region-metropolitana/',
  },
  {
    id: 'epa',
    name: 'EPA',
    date: null,
    url: 'https://www.epa.gov/wqc/aquatic-life-criteria-copper',
  },
  {
    id: 'chilota',
    name: 'Escuelita Chilota',
    work: 'Vera Sativa, «El Mapocho, de la mina al mar»',
    date: '2026-12-23',
    url: 'https://escuelitachilota.cl/2026/12/23/mapocho-de-la-mina-al-mar.html',
  },
] as const;

/** Fecha hasta la que se revisó el caso. Actualizar también public/sitemap.xml. */
export const CASE_UPDATED = '2026-12-24';

const LOCALES = { es: 'es-CL', en: 'en-GB' };

export const formatDate = (date: string, lang: keyof typeof LOCALES) =>
  new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
