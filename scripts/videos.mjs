// Robot de videos reales de YouTube para Tren del Caribe al Día — Vibras Positivas HM
import { readFile, writeFile } from 'node:fs/promises';

const ARCHIVO = 'data/videos.json';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const CONSULTAS = [
  'Tren del Caribe', 'Tren Regional del Caribe Colombia', 'tren Cartagena Barranquilla Santa Marta',
  'tren de cercanías Caribe Colombia', 'Tren del Caribe factibilidad', 'tren Valledupar Riohacha',
  'Corredor Férreo Central Colombia', 'ferrocarril Colombia Caribe 2026', 'tren Montería Córdoba'
];
const MAX_DIAS = 365; // solo videos del último año
const RELEVANTE = /tren|f[eé]rre|ferrocarril|ferroviari/i;
const LUGAR = /caribe|cartagena|barranquilla|santa marta|valledupar|riohacha|monter[ií]a|colombia|central|guajira|magdalena|c[oó]rdoba/i;
const FUERA = /m[eé]xic|tren maya|interoce[aá]nico|per[uú]\b|chile|argentin|espa[ñn]a|costa rica|panam[aá]|cuba\b|puerto rico|minecraft|roblox|juguete/i;

function diasDesde(hace) {
  const t = (hace || '').toLowerCase().replace('transmitido', '');
  const m = t.match(/(\d+)\s*(min|h|d|sem|w|m|a|y)/);
  if (!m) return null;
  const n = +m[1], u = m[2];
  if (u === 'min' || u === 'h') return 0;
  if (u === 'd') return n;
  if (u === 'sem' || u === 'w') return n * 7;
  if (u === 'm') return n * 30;
  return n * 365;
}
function buscarRenderers(nodo, out) {
  if (!nodo || typeof nodo !== 'object') return;
  if (nodo.videoRenderer) out.push(nodo.videoRenderer);
  for (const v of Object.values(nodo)) buscarRenderers(v, out);
}

async function main() {
  let previo = { items: [] };
  try { previo = JSON.parse(await readFile(ARCHIVO, 'utf8')); } catch {}
  const ahora = Date.now();
  const mapa = new Map(previo.items.filter(v => v.publicado && ahora - new Date(v.publicado) < MAX_DIAS * 864e5).map(v => [v.id, v]));
  for (const q of CONSULTAS) {
    try {
      const r = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}&sp=CAI%253D`, { headers: { 'user-agent': UA, 'accept-language': 'es-CO,es;q=0.9' }, signal: AbortSignal.timeout(15000) });
      const html = await r.text();
      const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
      if (!m) { console.log('sin ytInitialData', q); continue; }
      const lista = []; buscarRenderers(JSON.parse(m[1]), lista);
      for (const v of lista) {
        const titulo = v.title?.runs?.map(x => x.text).join('') || '';
        if (!v.videoId || !RELEVANTE.test(titulo) || !LUGAR.test(titulo) || FUERA.test(titulo)) continue;
        const hace = v.publishedTimeText?.simpleText || '';
        const dias = diasDesde(hace);
        if (dias === null || dias >= MAX_DIAS) continue;
        if (!mapa.has(v.videoId)) mapa.set(v.videoId, {
          publicado: new Date(ahora - dias * 864e5).toISOString(),
          id: v.videoId, titulo,
          canal: v.ownerText?.runs?.[0]?.text || '',
          hace, duracion: v.lengthText?.simpleText || '',
          visto: new Date().toISOString()
        });
      }
    } catch (e) { console.log('fallo', q, e.message); }
  }
  const items = [...mapa.values()].sort((a, b) => new Date(b.publicado) - new Date(a.publicado)).slice(0, 30);
  await writeFile(ARCHIVO, JSON.stringify({ actualizado: new Date().toISOString(), items }, null, 1));
  console.log('videos:', items.length);
}
main().catch(e => { console.error(e); process.exit(1); });
