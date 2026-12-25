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
for (const a of fs.readdirSync(D + '/l10n')) if (/^ui-.*\.json$/.test(a)) yaz(`${D}/l10n/${a}`, oku(`${D}/l10n/${a}`).replace(/Collabora Office Development Edition(?: \(CODE\))?|Collabora Office(?: for Web)?/g, AD));
const t = JSON.parse(oku(D + '/l10n/ui-tr.json')); let n = 0; for (const l of oku(B + '/ceviri.txt').split('\n')) { const i = l.indexOf('|'); if (i > 0 && !t[l.slice(0, i)]) { t[l.slice(0, i)] = l.slice(i + 1); n++; } } yaz(D + '/l10n/ui-tr.json', JSON.stringify(t)); console.log('eklenen çeviri', n);
