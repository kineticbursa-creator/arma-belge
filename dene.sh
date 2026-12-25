#!/bin/bash
# Kısa deneme: açılıyor mu, adı doğru mu, Word ve Excel dosyasını çevirebiliyor mu, kaydedilen dosyada ürün adı ne?
set -e; docker run -d --name dene -p 9980:9980 --cap-add MKNOD ${IMAJ:-belge} --o:ssl.enable=false --o:net.post_allow.host[0]=.* --o:logging.level=warning > /dev/null
for i in $(seq 40); do curl -fs localhost:9980/hosting/discovery > /dev/null && break; sleep 2; done; curl -fs localhost:9980/hosting/capabilities | tee /tmp/y.json; echo; ! grep -qi collabora /tmp/y.json
python3 - <<'P'
import zipfile
z=zipfile.ZipFile('/tmp/a.docx','w'); z.writestr('[Content_Types].xml','<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'); z.writestr('_rels/.rels','<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'); z.writestr('word/document.xml','<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Teklif şığüöç 4821</w:t></w:r></w:p></w:body></w:document>'); z.close()
P
printf 'Ürün,Adet\nSilindir,5\n' > /tmp/a.csv
curl -fs -F data=@/tmp/a.docx localhost:9980/cool/convert-to/pdf -o /tmp/a.pdf; pdftotext /tmp/a.pdf - | grep 'şığüöç 4821'; pdfinfo /tmp/a.pdf | grep -E 'Creator|Producer'
for f in docx:docx csv:xlsx docx:odt; do curl -fs -F data=@/tmp/a.${f%:*} localhost:9980/cool/convert-to/${f#*:} -o /tmp/b.${f#*:}; echo "== ${f#*:}"; unzip -p /tmp/b.${f#*:} docProps/app.xml meta.xml 2>/dev/null | grep -oE '<(Application|meta:generator)>[^<]*' ; done | tee /tmp/ad.txt; ! grep -qi collabora /tmp/ad.txt
docker exec dene sh -c 'ls /opt/cool/systemplate/usr/share/hunspell 2>/dev/null | head; ls /usr/share/hunspell | head -4'; docker logs dene 2>&1 | grep -iE 'ERR|WRN' | head -10; docker stats --no-stream dene
# Yardım ve dil dosyaları yerinde mi (kur.mjs gereksiz dilleri silerken bunları silmemeli)
docker exec dene sh -c 'cd /usr/share/coolwsd/browser/dist/l10n && ls && for a in localizations help-localizations ui-tr help-tr; do test -s $a.json || { echo "eksik: $a.json"; exit 1; }; done'
