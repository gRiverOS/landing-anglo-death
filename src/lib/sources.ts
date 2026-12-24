/** Fuentes citadas en /sobre y /about. */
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
] as const;

/** Fecha hasta la que se revisó el caso. Actualizar también public/sitemap.xml. */
export const CASE_UPDATED = '2026-12-24';

const LOCALES = { es: 'es-CL', en: 'en-GB' };

export const formatDate = (date: string, lang: keyof typeof LOCALES) =>
  new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
