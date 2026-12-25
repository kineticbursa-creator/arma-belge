// Derlemeden sonra, kurulum klasöründe: tanıtım ve sürüm denetimi kapalı, tema, simgeler, eksik Türkçe metinler. Beklenen yer bulunamazsa derleme durur.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const I = process.argv[2], B = path.dirname(fileURLToPath(import.meta.url)), D = I + '/usr/share/coolwsd/browser/dist', AD = 'Arma Ofis', oku = (y) => fs.readFileSync(y, 'utf8'), yaz = (y, m) => fs.writeFileSync(y, m);
let s = oku(D + '/cool.html');
for (const a of ['data-enable-welcome-message', 'data-auto-show-welcome', 'data-auto-show-feedback', 'data-allow-update-notification', 'data-enable-onboarding-tour']) { const e = new RegExp(`(${a}\\s*=\\s*)"%[A-Z_]+%"`); if (!e.test(s)) throw new Error('cool.html içinde yok: ' + a); s = s.replace(e, '$1"false"'); }
yaz(D + '/cool.html', s); fs.rmSync(D + '/welcome', { recursive: true, force: true });
const c = I + '/etc/coolwsd/coolwsd.xml'; let x = oku(c);
for (const [e, v] of [[/(<fetch_update_check [^>]*>)\d+(?=<)/, '$10'], [/(<allow_update_popup [^>]*>)true(?=<)/, '$1false']]) { if (!e.test(x)) throw new Error('coolwsd.xml: ' + e); x = x.replace(e, (t, g) => g + v.slice(2)); } yaz(c, x);
for (const a of fs.readdirSync(B + '/gorsel')) fs.copyFileSync(`${B}/gorsel/${a}`, `${D}/images/${a}`);
for (const a of ['branding.css', 'branding-desktop.css', 'branding-tablet.css', 'branding-mobile.css']) yaz(`${D}/${a}`, (fs.existsSync(`${D}/${a}`) ? oku(`${D}/${a}`) : '') + '\n' + oku(B + '/tema/arma.css'));
// Diller: yalnız Türkçe ve İngilizce
const dil = (a) => /^(tr|en)([-_.]|$)/.test(a);
for (const a of fs.readdirSync(D + '/l10n').filter((x) => /localizations\.json$/.test(x))) { const loc = D + '/l10n/' + a, lj = JSON.parse(oku(loc)); for (const k of Object.keys(lj)) if (!dil(k)) delete lj[k]; yaz(loc, JSON.stringify(lj)); }
for (const a of fs.readdirSync(D + '/l10n')) { const m = /^(?:ui|help|locore)-(.+)\.json$/.exec(a); if (m && m[1] !== 'localizations' && !dil(m[1])) fs.rmSync(`${D}/l10n/${a}`); }
const AD_RE = /(Copyright[^\n]{0,60}?the )?Collabora Office(?: Development Edition)?(?: \(CODE\)| for Web)?(?! contributors)/g, ADRES = 'https://github.com/kineticbursa-creator/arma-belge';
const temiz = (m) => m.replace(AD_RE, (t, c) => (c ? t : AD)).replace(/https?:\/\/(?:(?!gerrit)[a-z]+\.)?collabora(?:office|online)\.(?:com|org)[^\s'"`<>\\)]*/g, ADRES);
const gez = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? gez(`${d}/${e.name}`) : [`${d}/${e.name}`]));
for (const y of gez(D)) if (/\.(js|html|css)$/.test(y) || /l10n\/.*\.json$/.test(y)) { const m = oku(y); let t = temiz(m); if (/l10n\/ui-.*\.json$/.test(y)) { const j = JSON.parse(m), n = {}; for (const [k, v] of Object.entries(j)) if (!/collabora(office|online)\.(com|org)/.test(k + v)) n[temiz(k)] = typeof v === 'string' ? temiz(v) : v; t = JSON.stringify(n); } if (t !== m) yaz(y, t); }
yaz(c, temiz(oku(c)));
for (const a of ['nginx', 'apache2']) fs.rmSync(`${I}/etc/${a}`, { recursive: true, force: true }); // ters vekil örnekleri: Traefik kullanılır
for (const y of gez(I + '/usr/share/coolwsd')) if (/\.template$/.test(y)) yaz(y, temiz(oku(y)));
yaz(D + '/branding.css', oku(D + '/branding.css').replace(/\/\*[^*]*bugs\.collabora\.com[^*]*\*\//g, ''));
{ const m = oku(D + '/bundle.js'), i = m.search(/sdk\.collabora/); if (i > 0) console.log('kalan bağlantı:', JSON.stringify(m.slice(i - 160, i + 90))); }
fs.rmSync(I + '/usr/share/man', { recursive: true, force: true }); for (const y of fs.readdirSync(I + '/usr/share/coolwsd')) if (/sbom/.test(y)) fs.renameSync(`${I}/usr/share/coolwsd/${y}`, `${I}/usr/share/doc/arma-belge/${y}`);
for (const y of fs.readdirSync(I + '/usr/bin')) { const p = `${I}/usr/bin/${y}`, m = fs.readFileSync(p); if (m.subarray(0, 2).toString() === '#!') yaz(p, m.toString().replace(AD_RE, (t, k) => (k ? t : AD))); }
const t = JSON.parse(oku(D + '/l10n/ui-tr.json')); let n = 0; for (const l of oku(B + '/ceviri.txt').split('\n')) { const i = l.indexOf('|'); if (i > 0 && !t[l.slice(0, i)]) { t[l.slice(0, i)] = l.slice(i + 1); n++; } } yaz(D + '/l10n/ui-tr.json', JSON.stringify(t)); console.log('eklenen çeviri', n);
