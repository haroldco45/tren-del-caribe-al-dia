/* Tren del Caribe al Día — Vibras Positivas HM */
'use strict';
const URL_APP = 'https://tren-del-caribe-al-dia.netlify.app/';
// Los datos del robot se leen directo de GitHub (sus commits no gastan créditos de Netlify); si falla, copia local
const RAW = 'https://raw.githubusercontent.com/haroldco45/tren-del-caribe-al-dia/main/';
const TZ = 'America/Bogota';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Idioma ---------- */
const T = {
  es: {
    nav_hoy:'Hoy', nav_etapas:'En qué va', nav_promesas:'Promesómetro', nav_trazado:'Trazado', nav_cordoba:'¿Y Córdoba?', nav_peticion:'Petición', actualizar:'Actualizar',
    hero_pildora:'Orden del 27 de noviembre de 2026 · seguimiento ciudadano',
    hero_titulo:'¿Llegará el tren al Caribe?',
    hero_sub:'El Gobierno ordenó hacer en un año los estudios de factibilidad del tren que uniría a Cartagena, Barranquilla y Santa Marta, y que podría llegar a Valledupar, Riohacha y Montería. Aquí seguimos cada paso, cada promesa y cada noticia.',
    reloj_t:'Faltan para que entreguen la factibilidad', dias:'días', horas:'horas', minutos:'min', segundos:'seg',
    reloj_pie:'Plazo: {f}. Ha corrido el {p} % del tiempo.', reloj_vencido:'El plazo de un año se venció el {f}. ¿Entregaron el estudio?',
    hero_pie:'Fotos reales de la costa Caribe y de los trenes de Colombia.',
    hoy_t:'Hoy', hoy_i:'Lo último sobre el Tren del Caribe y los trenes que lo conectarían. Se actualiza cada vez que usted entra y el robot trae noticias nuevas cada 30 minutos.',
    buscar_ph:'Buscar en vivo: factibilidad, Montería, Elsa Noguera…', buscar:'Buscar',
    et_t:'¿En qué va el tren?', et_intro:'Va en el paso {n} de {t}: falta contratar los estudios de factibilidad.',
    et_nota:'La factibilidad es el estudio que dice si el tren se puede hacer, por dónde, cuánto cuesta de verdad y cómo se paga. Sin ese estudio no hay cierre financiero ni obra. El tren lleva más de 14 años de estudios y discusiones.',
    aqui:'Aquí va', pendiente:'Pendiente',
    pr_t:'Promesómetro', pr_i:'Lo que se ha prometido sobre el tren, quién lo prometió y si se cumplió. Cada promesa trae su fuente.',
    est_curso:'En curso', est_estudio:'En estudio', est_incumplida:'Sin cumplir', est_cumplida:'Cumplida', quedan:'Quedan {n} días',
    tz_t:'Por dónde pasaría', tz_i:'El trazado original va de Cartagena a Santa Marta pasando por Barranquilla. El presidente sumó a Valledupar y evaluará Riohacha y Montería. Toque una ciudad para ver qué se ha dicho de ella.',
    ley_orig:'Trazado original', ley_anun:'Anunciada por el presidente', ley_prop:'Pedida, en estudio', ley_con:'Conexión con la red nacional',
    tz_nota:'Mapa de referencia: muestra la ubicación de las ciudades, no el trazado definitivo, que aún no existe.',
    tipo_original:'Trazado original', tipo_anunciada:'Anunciada', tipo_propuesta:'En estudio', tipo_conexion:'Conexión',
    fi_t:'El tren en cifras', fi_i:'Lo que dice el estudio de prefactibilidad sobre cómo sería el tren.', muni:'municipios', fuente:'Fuente',
    ca_t:'Carga y comercio: lo que se juega la región', ca_num:'toneladas de carga al año podría mover el tren, según la prefactibilidad',
    co_t:'¿Y Córdoba y el Bajo Cauca?', vo_t:'¿Hasta dónde debería llegar el tren?', vo_i:'Dé su opinión y compártala por WhatsApp.',
    vo_ops:['Solo Cartagena – Barranquilla – Santa Marta','Sumar Valledupar y Riohacha','Llevarlo a Montería y Córdoba','Hasta el Bajo Cauca y Antioquia'],
    vo_res:'Usted eligió: «{o}».', vo_comp:'Compartir mi opinión', vo_txt:'Yo opino que el Tren del Caribe debería: {o}. Siga el proyecto aquí:',
    nc_t:'No lo confunda', nc_i:'Hay dos proyectos de tren hacia el Caribe en estudio al mismo tiempo. Son distintos.', ver_fuente:'Ver fuente',
    li_t:'Cómo llegamos hasta aquí',
    qu_t:'¿Quién responde?', qu_i:'Las entidades que deciden el futuro del tren. A todas les llega la petición de abajo.',
    vi_t:'Videos reales', vi_i:'Reportajes y entrevistas sobre el Tren del Caribe y los trenes de Colombia. El robot busca videos nuevos cada 30 minutos.',
    pg_t:'Lo que queremos saber',
    pe_t:'Derecho de petición: que nos digan en qué va el tren',
    pe_i:'Llene sus datos y envíe una sola petición a todas las entidades a la vez. La ley les da 15 días hábiles para responder (artículo 23 de la Constitución y Ley 1755 de 2015). Si una entidad no es la competente, debe pasarla a la que sí.',
    pe_nombre:'Nombre completo', pe_cc:'Cédula', pe_ciudad:'Ciudad', pe_correo:'Su correo para la respuesta', pe_tel:'Celular (opcional)', pe_soy:'Usted es',
    soy_ciud:'Ciudadano(a) interesado(a)', soy_com:'Comerciante o distribuidor(a)', soy_tra:'Transportador(a)', soy_est:'Estudiante', soy_vee:'Veedor(a) ciudadano(a)',
    pe_dest:'Se envía a', pe_enviar:'Enviar a todas las entidades', pe_gmail:'Abrir en Gmail', pe_copiar:'Copiar texto',
    pe_nota:'La app no guarda sus datos: el correo sale desde su propia cuenta. La FDN no publica un correo para peticiones: radíquela también en su página. Revise los correos antes de enviar; pueden cambiar.',
    fdn_web:'radicar en su página web',
    fu_t:'Todas las noticias', ver_mas:'Ver más',
    pie_txt:'App ciudadana independiente. No es del Gobierno, de las gobernaciones ni de ningún partido. Los datos vienen de medios de comunicación y entidades públicas, siempre con su fuente.',
    creditos:'Fotos: Wikimedia Commons — {c}. Fotos de noticias: de cada medio citado.',
    compartir:'Compartir por WhatsApp',
    hoy_ultimas:'Hoy no hay notas nuevas todavía. Estas son las últimas:', robot:'Robot: última búsqueda {h} (hora Colombia)',
    busc_cargando:'Buscando en vivo en los medios…', busc_ok:'{n} noticias en vivo encontradas', busc_nada:'La búsqueda en vivo no respondió. Mostramos lo que trajo el robot.',
    sin_noticias:'El robot está trayendo las primeras noticias. Toque «Actualizar» en un momento.',
    nueva:'NUEVA', hace_min:'hace {n} min', hace_h:'hace {n} h', hace_d:'hace {n} d',
    sin_videos:'El robot todavía no trae videos. Se llenan solos en la próxima búsqueda.', buscar_yt:'Ver videos en YouTube',
    copiado:'Texto copiado',
    compartir_txt:'¿Llegará el tren al Caribe? El Gobierno dio un año para la factibilidad del Tren del Caribe. Cuenta regresiva, promesas, trazado y noticias que se actualizan solas:'
  },
  en: {
    nav_hoy:'Today', nav_etapas:'Status', nav_promesas:'Promise tracker', nav_trazado:'Route', nav_cordoba:'Córdoba?', nav_peticion:'Petition', actualizar:'Refresh',
    hero_pildora:'Order of November 27, 2026 · citizen watch',
    hero_titulo:'Will the train reach the Caribbean?',
    hero_sub:'Colombia\'s government ordered a one-year feasibility study for the train that would link Cartagena, Barranquilla and Santa Marta, and might reach Valledupar, Riohacha and Montería. We track every step, every promise and every story.',
    reloj_t:'Time left to deliver the feasibility study', dias:'days', horas:'hours', minutos:'min', segundos:'sec',
    reloj_pie:'Deadline: {f}. {p}% of the time has passed.', reloj_vencido:'The one-year deadline expired on {f}. Was the study delivered?',
    hero_pie:'Real photos of Colombia\'s Caribbean coast and its trains.',
    hoy_t:'Today', hoy_i:'The latest on the Caribbean Train and the railways it would connect to. It refreshes every time you open the app, and the robot brings new stories every 30 minutes.',
    buscar_ph:'Live search: feasibility, Montería, Elsa Noguera…', buscar:'Search',
    et_t:'Where does the train stand?', et_intro:'It is at step {n} of {t}: the feasibility studies still have to be contracted.',
    et_nota:'The feasibility study says whether the train can be built, along which route, what it really costs and how it gets paid for. Without it there is no financial close and no construction. The train has gone through more than 14 years of studies and debate.',
    aqui:'We are here', pendiente:'Pending',
    pr_t:'Promise tracker', pr_i:'What has been promised about the train, who promised it and whether it was kept. Every promise has its source.',
    est_curso:'In progress', est_estudio:'Under study', est_incumplida:'Not kept', est_cumplida:'Kept', quedan:'{n} days left',
    tz_t:'Where it would run', tz_i:'The original route runs from Cartagena to Santa Marta through Barranquilla. The president added Valledupar and will study Riohacha and Montería. Tap a city to see what has been said about it.',
    ley_orig:'Original route', ley_anun:'Announced by the president', ley_prop:'Requested, under study', ley_con:'Link to the national network',
    tz_nota:'Reference map: it shows where the cities are, not the final route, which does not exist yet.',
    tipo_original:'Original route', tipo_anunciada:'Announced', tipo_propuesta:'Under study', tipo_conexion:'Connection',
    fi_t:'The train in numbers', fi_i:'What the pre-feasibility study says the train would look like.', muni:'towns', fuente:'Source',
    ca_t:'Freight and trade: what the region has at stake', ca_num:'tonnes of freight a year the train could move, per the pre-feasibility study',
    co_t:'What about Córdoba and Bajo Cauca?', vo_t:'How far should the train go?', vo_i:'Give your opinion and share it on WhatsApp.',
    vo_ops:['Only Cartagena – Barranquilla – Santa Marta','Add Valledupar and Riohacha','Take it to Montería and Córdoba','All the way to Bajo Cauca and Antioquia'],
    vo_res:'You chose: "{o}".', vo_comp:'Share my opinion', vo_txt:'I think the Caribbean Train should: {o}. Follow the project here:',
    nc_t:'Don\'t mix them up', nc_i:'Two railway projects toward the Caribbean are being studied at the same time. They are different.', ver_fuente:'See source',
    li_t:'How we got here',
    qu_t:'Who answers?', qu_i:'The agencies that decide the train\'s future. All of them get the petition below.',
    vi_t:'Real videos', vi_i:'Reports and interviews about the Caribbean Train and Colombia\'s railways. The robot looks for new videos every 30 minutes.',
    pg_t:'What we want to know',
    pe_t:'Right of petition: tell us where the train stands',
    pe_i:'Fill in your details and send one petition to every agency at once. By law they have 15 business days to answer (Article 23 of the Constitution, Law 1755 of 2015). If an agency is not competent, it must forward it.',
    pe_nombre:'Full name', pe_cc:'ID number (cédula)', pe_ciudad:'City', pe_correo:'Your email for the reply', pe_tel:'Mobile (optional)', pe_soy:'You are',
    soy_ciud:'An interested citizen', soy_com:'A merchant or distributor', soy_tra:'A transporter', soy_est:'A student', soy_vee:'A citizen watchdog',
    pe_dest:'Sent to', pe_enviar:'Send to all agencies', pe_gmail:'Open in Gmail', pe_copiar:'Copy text',
    pe_nota:'The app does not store your data: the email goes out from your own account. The FDN does not publish a petitions email, so also file it on its website. Check the addresses before sending; they may change. The petition itself is in Spanish, as Colombian agencies require.',
    fdn_web:'file it on its website',
    fu_t:'All news', ver_mas:'Show more',
    pie_txt:'Independent citizen app. Not affiliated with the government, the departments or any party. Data comes from news media and public agencies, always with its source.',
    creditos:'Photos: Wikimedia Commons — {c}. News photos: from each cited outlet.',
    compartir:'Share on WhatsApp',
    hoy_ultimas:'No new stories today yet. Here are the latest:', robot:'Robot: last search {h} (Colombia time)',
    busc_cargando:'Searching live across the media…', busc_ok:'{n} live stories found', busc_nada:'Live search did not respond. Showing what the robot found.',
    sin_noticias:'The robot is fetching the first stories. Tap "Refresh" in a moment.',
    nueva:'NEW', hace_min:'{n} min ago', hace_h:'{n} h ago', hace_d:'{n} d ago',
    sin_videos:'The robot has not brought videos yet. They fill in on the next search.', buscar_yt:'See videos on YouTube',
    copiado:'Text copied',
    compartir_txt:'Will the train reach Colombia\'s Caribbean coast? The government gave one year for the feasibility study. Countdown, promises, route and auto-updating news:'
  }
};
let LANG = 'es';
try { LANG = localStorage.getItem('tc_lang') || 'es'; } catch {}
if (!T[LANG]) LANG = 'es';
const t = (k, v = {}) => String(T[LANG][k] ?? T.es[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const Tx = (o, es = 'es', en = 'en') => (LANG === 'en' && o[en]) ? o[en] : o[es];
const num = (n, dec = 0) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });

function aplicarIdioma() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- Fechas en hora de Colombia ---------- */
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const diaCO = d => fmtDia.format(new Date(d));
const hoyCO = () => diaCO(Date.now());
const loc = () => LANG === 'es' ? 'es-CO' : 'en-US';
function fechaLarga(d, conHora) {
  return new Intl.DateTimeFormat(loc(), { timeZone: TZ, day: 'numeric', month: 'short', year: conHora ? undefined : 'numeric', hour: conHora ? 'numeric' : undefined, minute: conHora ? '2-digit' : undefined }).format(new Date(d));
}
function fechaCorta(f, x = {}) {
  const o = x.solo_anio ? { year: 'numeric' } : x.solo_mes ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  return new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(new Date(f + 'T12:00:00Z'));
}
function hace(d) {
  const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000));
  if (m < 60) return t('hace_min', { n: m });
  if (m < 1440) return t('hace_h', { n: Math.round(m / 60) });
  return t('hace_d', { n: Math.round(m / 1440) });
}
// Medianoche de Colombia (UTC-5, sin horario de verano)
const finDia = f => new Date(f + 'T00:00:00-05:00').getTime();

/* ---------- Datos ---------- */
let D = { tren: null, noticias: { items: [] }, videos: { items: [] }, creditos: [] };
let FOTOS = {};      // slot -> url
let BASE_FOTOS = RAW;
let enVivo = [];
async function cargarJSON(ruta) {
  for (const base of [RAW, '']) {
    try {
      const r = await fetch(`${base}${ruta}?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) return { j: await r.json(), base };
    } catch {}
  }
  throw new Error(ruta);
}
async function cargarTodo() {
  const [a, n, v, c] = await Promise.allSettled(['data/tren.json', 'data/noticias.json', 'data/videos.json', 'img/creditos.json'].map(cargarJSON));
  if (a.status === 'fulfilled') D.tren = a.value.j;
  if (n.status === 'fulfilled') D.noticias = n.value.j;
  if (v.status === 'fulfilled') D.videos = v.value.j;
  if (c.status === 'fulfilled' && Array.isArray(c.value.j)) {
    D.creditos = c.value.j; BASE_FOTOS = c.value.base;
    FOTOS = Object.fromEntries(D.creditos.map(x => [x.slot, BASE_FOTOS + x.archivo]));
  }
}
const fotosBase = () => ['tren', 'cartagena', 'barranquilla', 'santamarta', 'puerto', 'tren2'].map(s => FOTOS[s]).filter(Boolean);

/* ---------- Búsqueda en vivo (Google News + Bing por proxies) ---------- */
const TREN = /\btren|f[eé]rre|ferrocarril|ferroviari/i;
const LUGAR = /caribe|cartagena|barranquilla|santa marta|valledupar|riohacha|monter[ií]a|c[oó]rdoba|guajira|magdalena|atl[aá]ntico|bol[ií]var|chiriguan|ci[eé]naga|noguera|cesar|central|findeter|fdn/i;
const FUERA = /m[eé]xic|tren maya|interoce[aá]nico|per[uú]\b|chile|argentin|espa[ñn]a|costa rica|panam[aá]|ecuador|venezuel|cuba\b|puerto rico/i;
const PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
];
async function traerProxy(u) {
  for (const p of PROXIES) {
    try {
      const r = await fetch(p(u), { signal: AbortSignal.timeout(9000) });
      if (r.ok) { const txt = await r.text(); if (txt.includes('<item')) return txt; }
    } catch {}
  }
  throw new Error('proxies');
}
function parsearRSS(xml, bing) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map(it => {
    let titulo = it.querySelector('title')?.textContent?.trim() || '';
    let url = it.querySelector('link')?.textContent?.trim() || '';
    let fuente = it.querySelector('source')?.textContent?.trim() || '';
    if (bing) { try { url = new URL(url).searchParams.get('url') || url; } catch {} }
    else if (titulo.includes(' - ')) { const i = titulo.lastIndexOf(' - '); fuente = fuente || titulo.slice(i + 3); titulo = titulo.slice(0, i); }
    const f = new Date(it.querySelector('pubDate')?.textContent || Date.now());
    let foto = '';
    const media = [...it.getElementsByTagName('*')].find(e => /content|thumbnail|Image/i.test(e.localName) && (e.getAttribute('url') || /^https?:/.test(e.textContent)));
    if (media) foto = media.getAttribute('url') || media.textContent;
    if (/bing\.com\/th/.test(foto)) foto = '';
    if (!fuente) { try { fuente = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
    return { titulo, url, fuente, fecha: isNaN(f) ? new Date().toISOString() : f.toISOString(), imagen: foto, vivo: true };
  }).filter(x => x.titulo && x.url);
}
async function buscarEnVivo(q) {
  const qq = q ? (TREN.test(q) ? `${q} Colombia` : `tren ${q} Caribe`) : '"Tren del Caribe" OR "Tren Regional del Caribe"';
  const g = `https://news.google.com/rss/search?q=${encodeURIComponent(qq + ' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  const b = `https://www.bing.com/news/search?q=${encodeURIComponent(qq)}&format=rss&setlang=es-CO&cc=CO&qft=sortbydate%3d%221%22`;
  const res = await Promise.allSettled([traerProxy(g).then(x => parsearRSS(x, false)), traerProxy(b).then(x => parsearRSS(x, true))]);
  const out = res.flatMap(r => r.status === 'fulfilled' ? r.value : []).filter(x => !FUERA.test(x.titulo));
  return q ? out : out.filter(x => TREN.test(x.titulo) && LUGAR.test(x.titulo));
}
const claveT = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').slice(0, 80);
function mezclar(...listas) {
  const m = new Map();
  for (const l of listas) for (const it of l) {
    const k = claveT(it.titulo);
    const prev = m.get(k);
    if (!prev) m.set(k, it); else if (!prev.imagen && it.imagen) prev.imagen = it.imagen;
  }
  return [...m.values()].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
const todas = () => mezclar(enVivo, D.noticias.items || []);

/* ---------- Tarjetas ---------- */
let fotoRelleno = 0;
function tarjeta(n, grande) {
  const nueva = Date.now() - new Date(n.fecha) < 6 * 3600e3;
  const sello = `<span class="tj-hace ${nueva ? 'nueva' : ''}">${nueva ? t('nueva') + ' · ' : ''}${hace(n.fecha)}</span>`;
  const fb = fotosBase();
  const img = n.imagen || (fb.length ? fb[(fotoRelleno++) % fb.length] : '');
  const foto = `<div class="tj-foto ${n.imagen ? '' : 'relleno'}" ${img ? `style="background-image:url('${esc(img)}')"` : ''}>${sello}</div>`;
  return `<a class="tj rv ${grande ? 'grande' : ''}" href="${esc(n.url)}" target="_blank" rel="noopener">${foto}<div class="tj-cuerpo"><span class="tj-fuente">${esc(n.fuente)}</span><h3>${esc(n.titulo)}</h3></div></a>`;
}

/* ---------- Hero ---------- */
function pintarHero() {
  const deNoticias = todas().filter(n => /^https?:/.test(n.imagen || '')).slice(0, 4).map(n => n.imagen);
  const fotos = [FOTOS.tren, ...deNoticias, ...fotosBase()].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 7);
  const cont = $('#heroFotos');
  const firma = fotos.join('|');
  if (cont.dataset.f !== firma) {
    cont.dataset.f = firma;
    cont.innerHTML = fotos.map((f, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url('${esc(f)}')"></div>`).join('');
  }
  $('#heroPie').textContent = t('hero_pie');
  if (!D.tren) return;
  $('#marcador').innerHTML = D.tren.cifras.map(c => `<div>
      <span class="m-num">${esc(c.pre || '')}<b class="cuenta" data-fin="${c.num}" data-dec="${c.dec || 0}">0</b><small>${esc(Tx(c, 'suf', 'suf_en') || '')}</small></span>
      <span class="m-etq">${esc(Tx(c))}</span>
      <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.fuente)}</a></div>`).join('');
}
function animarCuentas() {
  document.querySelectorAll('.cuenta').forEach(el => {
    const fin = +el.dataset.fin || 0, dec = +el.dataset.dec || 0, ini = performance.now(), dur = 1800;
    const paso = ahora => {
      const p = Math.min(1, (ahora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = num(dec ? fin * e : Math.round(fin * e), dec);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
let rotador;
function rotarHero() {
  clearInterval(rotador);
  rotador = setInterval(() => {
    const fs = [...document.querySelectorAll('#heroFotos div')];
    if (fs.length < 2) return;
    const i = Math.max(0, fs.findIndex(f => f.classList.contains('on')));
    fs[i].classList.remove('on'); fs[(i + 1) % fs.length].classList.add('on');
  }, 6000);
}

/* ---------- Cuenta regresiva ---------- */
let relojInt;
function pintarReloj() {
  if (!D.tren) return;
  const ini = finDia(D.tren.orden), fin = finDia(D.tren.plazo);
  const tick = () => {
    const ahora = Date.now(), resta = fin - ahora;
    const p = Math.min(100, Math.max(0, (ahora - ini) / (fin - ini) * 100));
    $('#rBarra').style.width = p.toFixed(2) + '%';
    if (resta <= 0) {
      ['#rDias', '#rHoras', '#rMin', '#rSeg'].forEach(s => $(s).textContent = '0');
      $('#relojPie').textContent = t('reloj_vencido', { f: fechaCorta(D.tren.plazo) });
      $('#reloj').classList.add('vencido');
      return;
    }
    const s = Math.floor(resta / 1000);
    $('#rDias').textContent = num(Math.floor(s / 86400));
    $('#rHoras').textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, '0');
    $('#rMin').textContent = String(Math.floor(s % 3600 / 60)).padStart(2, '0');
    $('#rSeg').textContent = String(s % 60).padStart(2, '0');
    $('#relojPie').textContent = t('reloj_pie', { f: fechaCorta(D.tren.plazo), p: num(p, 1) });
  };
  tick();
  clearInterval(relojInt);
  relojInt = setInterval(tick, 1000);
}
const diasRestantes = () => D.tren ? Math.max(0, Math.floor((finDia(D.tren.plazo) - Date.now()) / 864e5)) : 0;

function pintarCinta() {
  const items = todas().slice(0, 14);
  if (!items.length) { $('#cinta').innerHTML = ''; return; }
  const html = items.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.fuente)}</b>${esc(n.titulo)}</a>`).join('');
  $('#cinta').innerHTML = html + html;
}

/* ---------- Hoy ---------- */
const RAPIDAS = ['Tren del Caribe', 'factibilidad', 'Elsa Noguera', 'Valledupar', 'Riohacha', 'Montería', 'Chiriguaná', 'Corredor Férreo Central'];
function pintarRapidas() {
  $('#rapidas').innerHTML = RAPIDAS.map(r => `<button data-q="${esc(r)}">${esc(r)}</button>`).join('');
}
function pintarHoy() {
  const lista0 = todas();
  let lista = lista0.filter(n => diaCO(n.fecha) === hoyCO());
  let pre = '';
  if (lista.length < 3) { pre = `<p class="intro" style="grid-column:1/-1;margin:0">${lista0.length ? t('hoy_ultimas') : t('sin_noticias')}</p>`; lista = lista0.slice(0, 7); }
  $('#hoyFecha').textContent = fechaLarga(Date.now(), true);
  fotoRelleno = 0;
  $('#hoyLista').innerHTML = pre + lista.slice(0, 9).map((n, i) => tarjeta(n, i === 0)).join('');
  revelar();
}

/* ---------- Etapas ---------- */
function pintarEtapas() {
  if (!D.tren) return;
  const ps = D.tren.etapas, hechos = ps.filter(p => p.hecho).length;
  $('#etIntro').textContent = t('et_intro', { n: hechos + 1, t: ps.length });
  $('#etBarra').dataset.w = ((hechos + 0.5) / ps.length * 100).toFixed(1);
  $('#pasos').innerHTML = ps.map((p, i) => `<li class="paso-l rv ${p.hecho ? 'hecho' : ''} ${p.actual ? 'actual' : ''}">
      <span class="paso-n">${i + 1}</span>
      <div><b>${esc(Tx(p))}</b><small>${p.f ? fechaCorta(p.f, p) : p.nota_es ? esc(Tx(p, 'nota_es', 'nota_en')) : (p.actual ? t('aqui') : t('pendiente'))}</small></div></li>`).join('');
}

/* ---------- Promesómetro ---------- */
function pintarPromesas() {
  if (!D.tren) return;
  $('#listaPromesas').innerHTML = D.tren.promesas.map(p => `<article class="promesa rv est-${p.estado}">
      <div class="pm-cab"><span class="pm-est">${t('est_' + p.estado)}</span><time>${fechaCorta(p.f)}</time></div>
      <h3>${esc(p.quien)}</h3>
      <p>${esc(Tx(p))}</p>
      ${p.cuenta ? `<div class="pm-cuenta"><b>${num(diasRestantes())}</b><span>${t('dias')}</span><div class="pm-pista"><i data-w="${Math.min(100, Math.max(0, (Date.now() - finDia(D.tren.orden)) / (finDia(D.tren.plazo) - finDia(D.tren.orden)) * 100)).toFixed(1)}"></i></div></div>` : ''}
      <a href="${esc(p.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(p.fuente)}</a>
    </article>`).join('');
}

/* ---------- Trazado (mapa de referencia) ---------- */
const MAPA = { w: 620, h: 520, lon0: -76.4, lon1: -72.4, lat0: 7.6, lat1: 11.95 };
const px = (lat, lon) => [((lon - MAPA.lon0) / (MAPA.lon1 - MAPA.lon0) * MAPA.w).toFixed(1), ((MAPA.lat1 - lat) / (MAPA.lat1 - MAPA.lat0) * MAPA.h).toFixed(1)];
let ciudadSel = 'barranquilla';
function pintarMapa() {
  if (!D.tren) return;
  const C = Object.fromEntries(D.tren.ciudades.map(c => [c.id, c]));
  const P = id => px(C[id].lat, C[id].lon);
  const ruta = ids => 'M' + ids.map(id => P(id).join(',')).join(' L');
  const ref = D.tren.referencia, R = px(ref.lat, ref.lon);
  const orig = ruta(['cartagena', 'barranquilla', 'santamarta']);
  const svg = `<svg viewBox="0 0 ${MAPA.w} ${MAPA.h}" role="img" aria-label="${esc(t('tz_t'))}">
    <defs>
      <linearGradient id="mar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b4a5c"/><stop offset="1" stop-color="#08161d"/></linearGradient>
      <pattern id="rej" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.05)"/></pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#mar)"/><rect width="100%" height="100%" fill="url(#rej)"/>
    <text x="24" y="40" class="m-mar">MAR CARIBE</text>
    <path d="${ruta(['valledupar', 'chiriguana'])}" class="r-con"/>
    <path d="${ruta(['santamarta', 'riohacha'])}" class="r-prop"/>
    <path d="${ruta(['cartagena', 'monteria'])}" class="r-prop"/>
    <path d="${ruta(['santamarta', 'valledupar'])}" class="r-anun"/>
    <path d="${orig}" class="r-orig" id="rOrig"/>
    <circle r="7" class="m-tren"><animateMotion dur="7s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"><mpath href="#rOrig"/></animateMotion></circle>
    <circle cx="${R[0]}" cy="${R[1]}" r="5" class="m-ref"/><text x="${+R[0] + 10}" y="${+R[1] + 4}" class="m-ref-t">${esc(ref.n)}</text>
    ${D.tren.ciudades.map(c => { const [x, y] = P(c.id); return `<g class="m-c t-${c.tipo} ${c.id === ciudadSel ? 'on' : ''}" data-id="${c.id}" tabindex="0">
      <circle cx="${x}" cy="${y}" r="16" class="m-halo"/><circle cx="${x}" cy="${y}" r="8" class="m-pt"/>
      <text x="${+x + (c.id === 'riohacha' ? -14 : 14)}" y="${+y - 12}" ${c.id === 'riohacha' ? 'text-anchor="end"' : ''}>${esc(c.n)}</text></g>`; }).join('')}
  </svg>`;
  $('#mapa').innerHTML = svg;
  pintarCiudad();
  $('#ciudades').innerHTML = D.tren.ciudades.map(c => `<button class="ciudad rv ${c.id === ciudadSel ? 'on' : ''}" data-id="${c.id}">
      <div class="ciudad-foto t-${c.tipo}" ${FOTOS[c.id] ? `style="background-image:url('${esc(FOTOS[c.id])}')"` : ''}><span>${t('tipo_' + c.tipo)}</span></div>
      <div class="ciudad-in"><b>${esc(c.n)}</b><small>${esc(c.dep)}</small></div></button>`).join('');
}
function pintarCiudad() {
  const c = D.tren.ciudades.find(x => x.id === ciudadSel);
  if (!c) return;
  $('#ciudadDet').innerHTML = `<div class="cd-foto t-${c.tipo}" ${FOTOS[c.id] ? `style="background-image:url('${esc(FOTOS[c.id])}')"` : ''}></div>
    <div class="cd-in"><span class="cd-tipo t-${c.tipo}">${t('tipo_' + c.tipo)}</span><h3>${esc(c.n)}</h3><small>${esc(c.dep)}</small><p>${esc(Tx(c))}</p></div>`;
}
function elegirCiudad(id) {
  ciudadSel = id;
  document.querySelectorAll('.m-c, .ciudad').forEach(g => g.classList.toggle('on', g.dataset.id === id));
  pintarCiudad();
}

/* ---------- Ficha, carga, Córdoba ---------- */
function pintarFicha() {
  if (!D.tren) return;
  $('#listaFicha').innerHTML = D.tren.ficha.map(f => `<div class="fc rv"><b><span class="cuenta" data-fin="${f.num}">0</span>${esc(Tx(f, 'suf', 'suf_en') || '')}</b><span>${esc(Tx(f))}</span></div>`).join('');
  const tot = D.tren.municipios.reduce((s, m) => s + m.n, 0);
  $('#municipios').innerHTML = D.tren.municipios.map(m => `<div class="mu rv"><span>${esc(m.dep)}</span><div class="mu-pista"><i data-w="${(m.n / tot * 100 * 2).toFixed(1)}"></i></div><b>${m.n}</b></div>`).join('') +
    `<p class="mu-tot">${tot} ${t('muni')}</p>`;
  $('#fichaFuente').innerHTML = `${t('fuente')}: <a href="${esc(D.tren.ficha_url)}" target="_blank" rel="noopener">${esc(D.tren.ficha_fuente)}</a>`;
  $('#cargaTxt').textContent = Tx(D.tren, 'carga_es', 'carga_en');
  $('#coTexto').textContent = Tx(D.tren, 'cordoba_es', 'cordoba_en');
  $('#coFuente').innerHTML = `${t('fuente')}: <a href="${esc(D.tren.cordoba_url)}" target="_blank" rel="noopener">${esc(D.tren.cordoba_fuente)}</a>`;
  const carga = $('#carga');
  if (FOTOS.puerto) carga.style.backgroundImage = `linear-gradient(90deg,rgba(8,22,29,.94),rgba(8,22,29,.6)),url('${FOTOS.puerto}')`;
  const reg = $('#cordoba');
  if (FOTOS.monteria) reg.style.backgroundImage = `linear-gradient(135deg,rgba(10,40,48,.93),rgba(8,22,29,.85)),url('${FOTOS.monteria}')`;
}
function pintarVoto() {
  let v = null;
  try { v = localStorage.getItem('tc_voto'); } catch {}
  $('#votoOps').innerHTML = T[LANG].vo_ops.map((o, i) => `<button class="vo ${String(i) === v ? 'on' : ''}" data-i="${i}">${esc(o)}</button>`).join('');
  if (v !== null && T[LANG].vo_ops[v]) {
    const o = T[LANG].vo_ops[v];
    $('#votoRes').innerHTML = `<p>${esc(t('vo_res', { o }))}</p><a class="btn-prim" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t('vo_txt', { o: o.toLowerCase() }) + ' ' + URL_APP)}">${t('vo_comp')}</a>`;
  } else $('#votoRes').innerHTML = '';
}

/* ---------- No confunda, línea, autoridades ---------- */
function pintarVs() {
  if (!D.tren) return;
  $('#vs').innerHTML = D.tren.no_confunda.map((x, i) => `<article class="vs-c rv ${i ? 'b' : 'a'}"><h3>${esc(x.t)}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('ver_fuente')}</a></article>`).join('<div class="vs-x">VS</div>');
}
function pintarLinea() {
  if (!D.tren) return;
  $('#lineaT').innerHTML = D.tren.linea.map(x => `<li class="rv"><time>${fechaCorta(x.f, x)}</time><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}</a></li>`).join('');
}
function pintarAutoridades() {
  if (!D.tren) return;
  $('#autoridades').innerHTML = D.tren.autoridades.map(a => `<div class="reg rv"><h3>${esc(a.q)}</h3><div class="who">${esc(a.who)}</div><p>${esc(Tx(a))}</p></div>`).join('');
  $('#listaPreguntas').innerHTML = D.tren.preguntas.map(p => `<div class="pg rv"><h3>${esc(Tx(p))}</h3></div>`).join('');
}

/* ---------- Videos ---------- */
function pintarVideos() {
  const vs = D.videos.items || [];
  if (!vs.length) {
    $('#reproductor').innerHTML = `<a class="btn-prim" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Tren del Caribe Colombia')}" target="_blank" rel="noopener">${t('buscar_yt')}</a>`;
    $('#listaVideos').innerHTML = `<p class="intro">${t('sin_videos')}</p>`;
    return;
  }
  const poner = id => {
    $('#reproductor').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    document.querySelectorAll('.vd').forEach(v => v.classList.toggle('on', v.dataset.id === id));
  };
  $('#listaVideos').innerHTML = vs.slice(0, 12).map(v => `<button class="vd" data-id="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><div>${esc(v.titulo)}<small>${esc(v.canal)}${v.hace ? ' · ' + esc(v.hace) : ''}</small></div></button>`).join('');
  $('#listaVideos').onclick = e => { const b = e.target.closest('.vd'); if (b) poner(b.dataset.id); };
  if (!$('#reproductor iframe')) poner(vs[0].id);
}

/* ---------- Derecho de petición ---------- */
const ENTIDADES = [
  ['Ministerio de Transporte', 'servicioalciudadano@mintransporte.gov.co'],
  ['Agencia Nacional de Infraestructura (ANI)', 'contactenos@ani.gov.co'],
  ['Findeter', 'findeter@findeter.gov.co'],
  ['Departamento Nacional de Planeación (DNP)', 'servicioalciudadano@dnp.gov.co'],
  ['Gobernación del Atlántico', 'atencionalciudadano@atlantico.gov.co'],
  ['Gobernación de Bolívar', 'notificaciones@bolivar.gov.co'],
  ['Gobernación del Magdalena', 'contactenos@magdalena.gov.co'],
  ['Gobernación del Cesar', 'contactenos@cesar.gov.co'],
  ['Gobernación de La Guajira', 'contactenos@laguajira.gov.co'],
  ['Gobernación de Córdoba', 'gobernador@cordoba.gov.co'],
  ['Procuraduría General de la Nación', 'quejas@procuraduria.gov.co']
];
const FDN = ['Financiera de Desarrollo Nacional (FDN)', 'https://www.fdn.com.co/'];
const ASUNTO = 'Derecho de petición — Estudios de factibilidad del Tren del Caribe (Tren Regional del Caribe)';
const SOY = {
  soy_ciud: 'ciudadano(a) interesado(a) en el desarrollo de la región Caribe',
  soy_com: 'comerciante o distribuidor(a) de la región, interesado(a) en el transporte de carga',
  soy_tra: 'transportador(a) de la región',
  soy_est: 'estudiante interesado(a) en la infraestructura del país',
  soy_vee: 'veedor(a) ciudadano(a)'
};
const datosForm = () => Object.fromEntries(new FormData($('#formPet')));
function pintarSelSoy() {
  const sel = $('#selSoy'), v = sel.value;
  sel.innerHTML = Object.keys(SOY).map(k => `<option value="${k}">${esc(t(k))}</option>`).join('');
  sel.value = v || 'soy_ciud';
}
function textoPeticion() {
  const f = datosForm();
  const soy = SOY[f.soy] || SOY.soy_ciud;
  const hoy = new Intl.DateTimeFormat('es-CO', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  return `${f.ciudad || '[Ciudad]'}, ${hoy}

Señores
Ministerio de Transporte; Financiera de Desarrollo Nacional (FDN); Agencia Nacional de Infraestructura (ANI); Financiera de Desarrollo Territorial (Findeter); Departamento Nacional de Planeación (DNP); Gobernaciones del Atlántico, Bolívar, Magdalena, Cesar, La Guajira y Córdoba; Procuraduría General de la Nación.

Asunto: Derecho de petición de información sobre los estudios de factibilidad del Tren del Caribe (Tren Regional del Caribe).

Yo, ${f.nombre || '[Nombre completo]'}, identificado(a) con cédula de ciudadanía ${f.cc || '[Cédula]'}, ${soy}, en ejercicio del derecho fundamental de petición del artículo 23 de la Constitución Política y de la Ley 1755 de 2015, respetuosamente solicito la siguiente información, cada entidad dentro de su competencia:

1. Acto administrativo, instrucción o documento mediante el cual se ordenó al Ministerio de Transporte y a la Financiera de Desarrollo Nacional adelantar los estudios de factibilidad del Tren del Caribe, anunciada por el señor presidente de la República el 27 de noviembre de 2026.

2. Cronograma de los estudios de factibilidad: fecha prevista para contratarlos, modalidad de contratación, valor estimado, fuente de los recursos y fecha de entrega. Precisar si el plazo de un año anunciado se cuenta desde el 27 de noviembre de 2026 o desde la firma del contrato.

3. Trazado que se estudiará: si incluye solo el corredor Cartagena – Barranquilla – Santa Marta o también Valledupar, Riohacha, Montería, Ciénaga de Oro y la conexión con el corredor férreo en Chiriguaná (Cesar).

4. Estado y resultados del convenio suscrito en agosto de 2022 entre Findeter y las gobernaciones de Bolívar, Atlántico y Magdalena para llevar el proyecto a factibilidad: recursos comprometidos, recursos ejecutados y productos entregados.

5. Copia o enlace público del estudio de prefactibilidad elaborado con Findeter, con su costo estimado, demanda de carga y pasajeros, número de municipios y estaciones previstas.

6. Esquema de financiación que se evalúa para la construcción (Presupuesto General de la Nación, regalías, aportes departamentales, banca multilateral o asociación público-privada) y el papel de cada entidad en el cierre financiero.

7. Mecanismos de participación ciudadana y de rendición de cuentas previstos para que las comunidades de los departamentos del Caribe, incluidos Córdoba y la subregión del Bajo Cauca, conozcan los avances del proyecto.

Si alguna entidad no es competente para responder alguno de los puntos, le solicito darle traslado a la entidad competente e informarme, según el artículo 21 de la Ley 1755 de 2015.

Recibiré respuesta en el correo electrónico ${f.correo || '[correo]'}${f.tel ? ' y en el celular ' + f.tel : ''}.

Atentamente,

${f.nombre || '[Nombre completo]'}
C.C. ${f.cc || '[Cédula]'}
${f.ciudad || '[Ciudad]'}`;
}
function pintarPeticion() {
  pintarSelSoy();
  $('#destinos').innerHTML = ENTIDADES.map(([n, c]) => `<li>${esc(n)} — <span>${esc(c)}</span></li>`).join('') +
    `<li>${esc(FDN[0])} — <a href="${FDN[1]}" target="_blank" rel="noopener">${t('fdn_web')}</a></li>`;
  $('#petTexto').textContent = textoPeticion();
}

/* ---------- Todas las noticias y créditos ---------- */
let cuantas = 20;
function pintarTodas() {
  const ts = todas();
  $('#todas').innerHTML = ts.slice(0, cuantas).map(n => `<a class="lf" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${fechaLarga(n.fecha)}</time><div><span>${esc(n.fuente)}</span><b>${esc(n.titulo)}</b></div></a>`).join('');
  $('#btnMas').style.display = ts.length > cuantas ? '' : 'none';
  const h = D.noticias.actualizado;
  $('#robotHora').textContent = h ? t('robot', { h: fechaLarga(h, true) }) : '';
  const cr = D.creditos.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}${c.licencia ? ' (' + esc(c.licencia) + ')' : ''}</a>`).join(', ');
  $('#creditosFotos').innerHTML = cr ? t('creditos', { c: cr }) : '';
}

/* ---------- Animaciones al bajar ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('ya');
  e.target.querySelectorAll('[data-w]').forEach(i => i.style.width = i.dataset.w + '%');
  io.unobserve(e.target);
}), { threshold: .12 }) : null;
function revelar() {
  document.querySelectorAll('.rv:not(.ya), .tramite-barra:not(.ya)').forEach(el => {
    if (io) io.observe(el);
    else { el.classList.add('ya'); el.querySelectorAll('[data-w]').forEach(i => i.style.width = i.dataset.w + '%'); }
  });
}

function pintarTodo() {
  aplicarIdioma(); pintarHero(); pintarReloj(); pintarCinta(); pintarRapidas(); pintarHoy(); pintarEtapas(); pintarPromesas();
  pintarMapa(); pintarFicha(); pintarVoto(); pintarVs(); pintarLinea(); pintarAutoridades(); pintarVideos(); pintarPeticion(); pintarTodas(); revelar();
}

async function vivo(q) {
  const est = $('#estadoBusq');
  est.textContent = t('busc_cargando');
  try {
    const r = await buscarEnVivo(q);
    if (!r.length) throw new Error('vacio');
    est.textContent = t('busc_ok', { n: r.length });
    if (q) {
      fotoRelleno = 0;
      $('#hoyLista').innerHTML = mezclar(r).slice(0, 12).map((n, i) => tarjeta(n, i === 0)).join('');
      revelar();
    } else { enVivo = mezclar(enVivo, r); pintarHoy(); pintarCinta(); pintarHero(); pintarTodas(); revelar(); }
  } catch { est.textContent = t('busc_nada'); }
}
function buscarDesde(q) {
  $('#q').value = q;
  $('#hoy').scrollIntoView({ behavior: 'smooth' });
  vivo(q);
}
async function actualizar() {
  const b = $('#btnActualizar');
  b.classList.add('cargando');
  await cargarTodo();
  pintarTodo(); animarCuentas();
  await vivo($('#q').value.trim());
  b.classList.remove('cargando');
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  aplicarIdioma();
  await cargarTodo();
  pintarTodo(); animarCuentas(); rotarHero();
  vivo('');  // búsqueda en vivo al abrir
  $('#btnActualizar').onclick = actualizar;
  $('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('tc_lang', LANG); } catch {} pintarTodo(); animarCuentas(); };
  $('#btnBuscar').onclick = () => vivo($('#q').value.trim());
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') vivo($('#q').value.trim()); });
  $('#rapidas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) buscarDesde(b.dataset.q); });
  $('#mapa').addEventListener('click', e => { const g = e.target.closest('.m-c'); if (g) elegirCiudad(g.dataset.id); });
  $('#mapa').addEventListener('keydown', e => { const g = e.target.closest('.m-c'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegirCiudad(g.dataset.id); } });
  $('#ciudades').addEventListener('click', e => { const b = e.target.closest('.ciudad'); if (b) { elegirCiudad(b.dataset.id); $('#mapa').scrollIntoView({ behavior: 'smooth', block: 'center' }); } });
  $('#votoOps').addEventListener('click', e => { const b = e.target.closest('.vo'); if (!b) return; try { localStorage.setItem('tc_voto', b.dataset.i); } catch {} pintarVoto(); });
  $('#btnMas').onclick = () => { cuantas += 20; pintarTodas(); };
  $('#formPet').addEventListener('input', () => $('#petTexto').textContent = textoPeticion());
  $('#formPet').addEventListener('change', () => $('#petTexto').textContent = textoPeticion());
  $('#formPet').addEventListener('submit', e => {
    e.preventDefault();
    const to = ENTIDADES.map(x => x[1]).join(',');
    location.href = `mailto:${to}?subject=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`;
  });
  $('#btnGmail').onclick = () => {
    if (!$('#formPet').reportValidity()) return;
    const to = ENTIDADES.map(x => x[1]).join(',');
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`, '_blank');
  };
  $('#btnCopiar').onclick = async () => {
    try { await navigator.clipboard.writeText(textoPeticion()); $('#btnCopiar').textContent = t('copiado'); setTimeout(() => $('#btnCopiar').textContent = t('pe_copiar'), 2000); } catch {}
  };
  $('#btnCompartir').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(t('compartir_txt') + ' ' + URL_APP)}`, '_blank');
  // Se refresca sola mientras está abierta y al volver a la app
  setInterval(actualizar, 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') actualizar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
});
