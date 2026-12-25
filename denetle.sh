#!/bin/bash
# Kurulumda özgün ürünün markası kalmış mı? Telif / lisans satırları, kaynak adresleri ve teknik dosya yolları dışında kalan her geçiş derlemeyi durdurur.
cd kok; IZIN='part of the Collabora Office project|contributors|Copyright|copyright|SPDX|LICEN|gerrit\.collaboraoffice|github\.com/Collabora|/opt/collaboraoffice|açık kaynak kodundan'
{ grep -rIoE '.{0,70}[Cc]ollabora (Office|Online|Productivity|office|online|productivity|development).{0,50}|.{0,60}[a-z]\.collabora[a-z]*\.[a-z]+.{0,30}' --exclude-dir=doc --exclude='LICENSE*' --exclude='CREDITS*' --exclude='NOTICE*' --exclude='THIRDPARTY*' . | grep -vE "$IZIN"
  for f in $(find usr/bin opt/collaboraoffice/program -maxdepth 1 -type f \( -perm -u+x -o -name '*.so' \)); do strings -n 8 "$f" | grep -iE 'collabora (office|online|productivity)' | grep -vE "$IZIN" | sort -u | sed "s#^#$f: #" | cut -c1-200; done
  find . -iname '*collabora*' -not -path './opt/collaboraoffice' | grep -vE 'collabora-office-white.svg|/doc/arma-belge/|collaborative|theme_definitions/collabora$'; } | sort | uniq -c | sort -rn | cut -c1-240 > /tmp/marka.txt
wc -l < /tmp/marka.txt; cut -c1-260 /tmp/marka.txt | head -120; [ ! -s /tmp/marka.txt ]
