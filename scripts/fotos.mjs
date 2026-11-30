// Fotos reales de las ciudades y del tren, de Wikimedia Commons, con su crédito — Tren del Caribe al Día
// Solo descarga las que faltan. Necesita sharp.
import { readFile, writeFile, access, mkdir } from 'node:fs/promises';

const UA = 'TrenDelCaribeAlDia/1.0 (https://github.com/haroldco45/tren-del-caribe-al-dia; app ciudadana de Vibras Positivas HM)';
const SLOTS = [
  { id: 'tren', q: ['Fenoco tren carbón', 'Fenoco locomotive', 'coal train Colombia Magdalena', 'Tren de la Sabana locomotora', 'train Colombia railway'], debe: /fenoco|colombia|magdalena|ci[eé]naga|santa marta|cesar|bogot|sabana|zipaquir|atl[aá]ntico/i, no: /construction|construcci[oó]n|18\d\d|19[0-6]\d|antigu|hist[oó]ric/i },
  { id: 'tren2', q: ['Tren de la Sabana Bogotá', 'estación ferrocarril Colombia', 'Colombia railway station', 'Santa Marta railway'] },
  { id: 'cartagena', q: ['Cartagena de Indias skyline', 'Cartagena Colombia Bocagrande', 'Cartagena de Indias'] },
  { id: 'barranquilla', q: ['Barranquilla skyline', 'Barranquilla Colombia ciudad', 'Barranquilla'] },
  { id: 'santamarta', q: ['Santa Marta Colombia bahía', 'Bahía de Santa Marta', 'Santa Marta Magdalena Colombia'] },
  { id: 'valledupar', q: ['Valledupar Colombia', 'Valledupar ciudad', 'Río Guatapurí Valledupar'] },
  { id: 'riohacha', q: ['Riohacha La Guajira', 'Riohacha muelle', 'Riohacha'] },
  { id: 'monteria', q: ['Montería río Sinú', 'Montería Córdoba Colombia', 'Montería'] },
  { id: 'chiriguana', q: ['Chiriguaná Cesar', 'Chiriguaná', 'Cesar Colombia ferrocarril'] },
  { id: 'puerto', q: ['Contecar Cartagena', 'Puerto de Cartagena Manga contenedores', 'Port of Cartagena Colombia', 'Puerto de Barranquilla', 'Puerto de Santa Marta'], debe: /cartagena|barranquilla|santa marta|contecar|manga|colombia/i },
  { id: 'cienaga', q: ['Ciénaga Magdalena Colombia', 'Ciénaga Grande de Santa Marta', 'Ciénaga Magdalena'] }
];

const limpiar = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const existe = async p => { try { await access(p); return true; } catch { return false; } };

async function commons(q) {
  const u = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1600&format=json&origin=*`;
  const r = await fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('commons ' + r.status);
  const j = await r.json();
  const pages = Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  return pages.map(p => ({ titulo: p.title, ii: p.imageinfo?.[0] })).filter(x => x.ii && /jpeg/.test(x.ii.mime) && x.ii.width >= 1000 && x.ii.width > x.ii.height * 1.15 && !/map|mapa|logo|escudo|bandera|flag|coat|diagram|plano/i.test(x.titulo));
}

async function main() {
  let sharp;
  try { sharp = (await import('sharp')).default; } catch { console.log('sin sharp: no bajo fotos'); return; }
  await mkdir('img', { recursive: true });
  let creditos = [];
  try { creditos = JSON.parse(await readFile('img/creditos.json', 'utf8')); } catch {}
  const usados = new Set(creditos.map(c => c.titulo));
  let nuevas = 0;
  for (const s of SLOTS) {
    const archivo = `img/${s.id}.jpg`;
    if (await existe(archivo) && creditos.some(c => c.archivo === archivo)) continue;
    let hecho = false;
    for (const q of s.q) {
      if (hecho) break;
      let cands = [];
      try { cands = await commons(q); } catch (e) { console.log('fallo', q, e.message); continue; }
      for (const c of cands.filter(c => (!s.debe || s.debe.test(c.titulo)) && (!s.no || !s.no.test(c.titulo))).slice(0, 4)) {
        if (usados.has(c.titulo)) continue;
        try {
          const r = await fetch(c.ii.thumburl || c.ii.url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
          if (!r.ok) continue;
          const buf = Buffer.from(await r.arrayBuffer());
          await sharp(buf).rotate().resize(1600, 1000, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(archivo);
          const m = c.ii.extmetadata || {};
          creditos = creditos.filter(x => x.archivo !== archivo);
          creditos.push({
            archivo, slot: s.id,
            titulo: c.titulo,
            autor: limpiar(m.Artist?.value) || 'Wikimedia Commons',
            licencia: limpiar(m.LicenseShortName?.value) || '',
            url: c.ii.descriptionurl
          });
          usados.add(c.titulo);
          console.log('foto', s.id, '←', c.titulo);
          nuevas++; hecho = true; break;
        } catch (e) { console.log('no bajó', c.titulo, e.message); }
      }
    }
    if (!hecho) console.log('sin foto para', s.id);
  }
  await writeFile('img/creditos.json', JSON.stringify(creditos, null, 1));
  console.log('fotos nuevas:', nuevas);
}
main().catch(e => { console.error(e); process.exit(1); });
