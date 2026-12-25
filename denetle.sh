#!/bin/bash
# Kurulumda özgün ürünün markası kalmış mı? Telif / lisans satırları, kaynak adresleri ve teknik dosya yolları dışında kalan her geçiş derlemeyi durdurur.
cd kok; IZIN='contributors|Copyright|copyright|SPDX|LICEN|gerrit\.collaboraoffice|github\.com/Collabora|/opt/collaboraoffice|açık kaynak kodundan'
{ grep -rIoiE '.{0,70}collabora (office|online|productivity|development).{0,50}|.{0,60}www\.collabora[a-z]*\.[a-z]+.{0,30}' --exclude-dir=doc --exclude='LICENSE*' --exclude='CREDITS*' --exclude='NOTICE*' --exclude='THIRDPARTY*' . | grep -vE "$IZIN"
  for f in $(find usr/bin opt/collaboraoffice/program -maxdepth 1 -type f \( -perm -u+x -o -name '*.so' \)); do strings -n 8 "$f" | grep -iE 'collabora (office|online|productivity)' | grep -vE "$IZIN" | sort -u | sed "s#^#$f: #" | cut -c1-200; done
  find . -iname '*collabora*' -not -path './opt/collaboraoffice' | grep -vE 'collabora-office-white.svg'; } | sort | uniq -c | sort -rn > /tmp/marka.txt
wc -l < /tmp/marka.txt; cut -c1-260 /tmp/marka.txt | head -80; [ ! -s /tmp/marka.txt ]
