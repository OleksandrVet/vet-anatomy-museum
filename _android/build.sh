#!/bin/bash
set -eu
cd "$(dirname "$0")"
src=$PWD
cd "${BUILD_DIR:?}"
bt=$PWD/android-15
sdk=$PWD/android-35/android.jar
out=$(mktemp -d "$PWD/out.XXXXXX")
cd "$out"
mkdir -p res/drawable-nodpi res/values assets classes
cp "$src/../icon192.png" res/drawable-nodpi/emblem.png
cp "$src"/../{index.html,skeletons35.webp,exhibits35.webp,marks35.webp,anomaly.webp,anomalies.js,ency.js,museum.css,museum.js,access.js,horse.webp,rooms.webp,lungs.webp,organs.js,emblem.svg,icon192.png,icon512.png} assets/
cp "$src"/../{physiology.html,heart.html,functions.js,tissue.js,lab.js,systems.png,systems-2.webp,heart-section.png,organ-atlas.png,ovary-atlas.png,villus.png} assets/
mkdir -p assets/diagnostics
cp "$src"/../diagnostics/* assets/diagnostics/
cp "$src"/../organ*.webp "$src"/../micro*.jpg "$src"/../micro*.png "$src"/../micro*.webp assets/
python3 - <<'PY'
import re
p='assets/index.html'
s=open(p).read()
s=re.sub(r'<a id="directInstall".*?</a>|<button id="installMuseum".*?</button>|<link rel="manifest"[^>]*>','',s)
open(p,'w').write(s)
p='assets/access.js'
s=open(p).read()
s=s[:s.index('offline.innerHTML=')]+"""offline.innerHTML='<h3>VetMuseum · Android 4.6</h3><p>Описи, пошук, обране та вбудовані ілюстрації доступні без мережі. Для зовнішніх фотографій і 3D потрібен інтернет.</p><a href="https://oleksandrvet.github.io/vet-anatomy-museum/install.html">Перевірити версію на сайті</a>'
$('#offline').onclick=()=>show('Про застосунок',offline)
$('#offline').textContent='Про застосунок'
"""+s[s.index("const frame=$('#v3-frame')"):]
open(p,'w').write(s)
PY
echo '<resources><style name="Museum" parent="@android:style/Theme.Material.NoActionBar"><item name="android:windowBackground">#061414</item><item name="android:statusBarColor">#061414</item><item name="android:navigationBarColor">#061414</item></style></resources>' > res/values/style.xml
"$bt/aapt2" compile --dir res -o resources.zip
"$bt/aapt2" link -I "$sdk" --manifest "$src/AndroidManifest.xml" -A assets -o base.apk resources.zip
java -jar "$BUILD_DIR/ecj.jar" -1.8 -proc:none -bootclasspath "$sdk:$bt/core-lambda-stubs.jar" -encoding UTF-8 -d classes "$src/Museum.java"
"$bt/d8" --lib "$sdk" --min-api 26 --output . classes/io/github/oleksandrvet/vetmuseum/*.class
zip -q base.apk classes.dex
"$bt/zipalign" -f 4 base.apk aligned.apk
"$bt/apksigner" sign --ks "$KEY_DIR/vet.p12" --ks-pass "file:$KEY_DIR/pass" --out VetMuseum.apk aligned.apk
"$bt/apksigner" verify --verbose --print-certs VetMuseum.apk
"$bt/aapt2" dump badging VetMuseum.apk | head -12
echo "$out"
