// Derlemeden önce: programın kendi yazılarındaki ürün adı. Telif ve lisans satırlarına dokunulmaz.
import fs from 'node:fs';
const K = process.argv[2], AD = 'Arma Ofis';
export const adla = (s) => s.replace(/Collabora Office Development Edition(?: \(CODE\))?/g, AD).replace(/(Copyright[^\n]{0,40}?the )?Collabora Office(?: for Web)?(?! contributors)/g, (t, c) => (c ? t : AD));
for (const a of ['wsd/COOLWSD.cpp', 'wsd/McpServer.cpp', 'wsd/AIChatSession.cpp', 'browser/src/app/Util.ts', 'browser/html/cool.html.m4', 'browser/admin/adminSettings.html', 'browser/admin/adminIntegratorSettings.html.m4']) {
  const y = `${K}/${a}`, s = fs.readFileSync(y, 'utf8'), n = s.split('\n').map((l) => (/contributors|SPDX/.test(l) ? l : adla(l))).join('\n'); if (n === s) throw new Error('ürün adı bulunamadı: ' + a); fs.writeFileSync(y, n);
}
// Araçların ve motorun yazıları: hangi dosyada geçtiğine bakılmaz, yalnız çift tırnak içindeki yazılar değişir.
const gez = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? gez(`${d}/${e.name}`) : [`${d}/${e.name}`]));
let n = 0; for (const d of ['wsd', 'kit', 'common', 'net', 'tools', 'engine/sc', 'engine/svx/inc', 'engine/svx/source', 'engine/include', 'engine/vcl/uiconfig', 'engine/svx/uiconfig', 'engine/sfx2']) for (const y of fs.existsSync(`${K}/${d}`) ? gez(`${K}/${d}`) : []) {
  if (!/\.(cpp|cxx|hpp|hxx|hrc|h|ui|xcs|xcu)$/.test(y)) continue; const s = fs.readFileSync(y, 'utf8'); if (!/Collabora O/.test(s)) continue;
  const t = s.split('\n').map((l) => (/contributors|SPDX|part of the|^\s*(\/\/|\*|#\s*include|\/\*)/.test(l) ? l : /\.(ui|xc[su])$/.test(y) ? adla(l) : l.replace(/"(?:[^"\\]|\\.)*"/g, (q) => adla(q).replace(/Collabora Online(?! contributors)/g, AD)))).join('\n'); if (t !== s) { fs.writeFileSync(y, t); n++; console.log('ad:', y.slice(K.length + 1)); }
}
const fs1 = `${K}/wsd/FileServer.cpp`; fs.writeFileSync(fs1, fs.readFileSync(fs1, 'utf8').replace(/^.*appendDirectiveUrl\("img-src", "https:\/\/www\.collaboraoffice\.com\/"\);.*\n/m, ''));
const jail = `${K}/common/JailUtil.cpp`; fs.writeFileSync(jail, fs.readFileSync(jail, 'utf8').replace(/that Collabora "/, 'that Arma "').replace(/^(\s*")Office /m, '$1Ofis '));
for (const y of gez(`${K}/browser/src`)) if (/\.(ts|js)$/.test(y)) { const m = fs.readFileSync(y, 'utf8'), t = m.replace(/https:\/\/(sdk|forum|help|pkgs)\.collabora(office|online)\.com[^\s'"`]*/g, 'https://github.com/kineticbursa-creator/arma-belge'); if (t !== m) { fs.writeFileSync(y, t); console.log('bağlantı:', y.slice(K.length + 1)); } }
const u = `${K}/browser/src/app/Util.ts`; fs.writeFileSync(u, fs.readFileSync(u, 'utf8').replace('https://www.collaboraoffice.org/post/faq/', 'https://github.com/kineticbursa-creator/arma-belge'));
