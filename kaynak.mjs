// Derlemeden önce: programın kendi yazılarındaki ürün adı. Telif ve lisans satırlarına dokunulmaz.
import fs from 'node:fs';
const K = process.argv[2], AD = 'Arma Ofis';
export const adla = (s) => s.replace(/Collabora Office Development Edition(?: \(CODE\))?/g, AD).replace(/(Copyright[^\n]{0,40}?the )?Collabora Office(?: for Web)?(?! contributors)/g, (t, c) => (c ? t : AD));
for (const a of ['wsd/COOLWSD.cpp', 'wsd/McpServer.cpp', 'wsd/AIChatSession.cpp', 'browser/src/app/Util.ts', 'browser/html/cool.html.m4', 'browser/admin/adminSettings.html', 'browser/admin/adminIntegratorSettings.html.m4']) {
  const y = `${K}/${a}`, s = fs.readFileSync(y, 'utf8'), n = s.split('\n').map((l) => (/contributors|SPDX/.test(l) ? l : adla(l))).join('\n'); if (n === s) throw new Error('ürün adı bulunamadı: ' + a); fs.writeFileSync(y, n);
}
const u = `${K}/browser/src/app/Util.ts`; fs.writeFileSync(u, fs.readFileSync(u, 'utf8').replace('https://www.collaboraoffice.org/post/faq/', 'https://github.com/kineticbursa-creator/arma-belge'));
