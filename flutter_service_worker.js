'use strict';
const ON_EK = 'denetim-';
const SURUM = ON_EK + 'cec1fb27a624';
const ON_BELLEK = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/fonts/DenetimSembol-Bold.ttf", "assets/assets/fonts/DenetimSembol-Regular.ttf", "assets/assets/fonts/Nunito-Bold.ttf", "assets/assets/fonts/Nunito-ExtraBold.ttf", "assets/assets/fonts/Nunito-Regular.ttf", "assets/assets/fonts/Nunito-SemiBold.ttf", "assets/assets/icerik/BNK_D01.bin", "assets/assets/icerik/BNK_D02.bin", "assets/assets/icerik/BNK_D03.bin", "assets/assets/icerik/BNK_D04.bin", "assets/assets/icerik/BNK_D05.bin", "assets/assets/icerik/BNK_U01.bin", "assets/assets/icerik/BNK_U02.bin", "assets/assets/icerik/BNK_U03.bin", "assets/assets/icerik/BNK_U04.bin", "assets/assets/icerik/BNK_U05.bin", "assets/assets/icerik/BNK_U06.bin", "assets/assets/icerik/BNK_U07.bin", "assets/assets/icerik/BNK_U08.bin", "assets/assets/icerik/BNK_U09.bin", "assets/assets/icerik/BNK_U10.bin", "assets/assets/icerik/BNK_U11.bin", "assets/assets/icerik/BNK_U12.bin", "assets/assets/icerik/BNK_U13.bin", "assets/assets/icerik/BNK_U14.bin", "assets/assets/icerik/BNK_U15.bin", "assets/assets/icerik/BNK_U16.bin", "assets/assets/icerik/BNK_U17.bin", "assets/assets/icerik/BNK_U18.bin", "assets/assets/icerik/BNK_U19.bin", "assets/assets/icerik/BNK_U20.bin", "assets/assets/icerik/KYFY_D01.bin", "assets/assets/icerik/KYFY_D02.bin", "assets/assets/icerik/KYFY_D03.bin", "assets/assets/icerik/KYFY_D04.bin", "assets/assets/icerik/KYFY_D05.bin", "assets/assets/icerik/KYFY_U01.bin", "assets/assets/icerik/KYFY_U02.bin", "assets/assets/icerik/KYFY_U03.bin", "assets/assets/icerik/KYFY_U04.bin", "assets/assets/icerik/KYFY_U05.bin", "assets/assets/icerik/KYFY_U06.bin", "assets/assets/icerik/KYFY_U07.bin", "assets/assets/icerik/KYFY_U08.bin", "assets/assets/icerik/KYFY_U09.bin", "assets/assets/icerik/KYFY_U10.bin", "assets/assets/icerik/SGK_D01.bin", "assets/assets/icerik/SGK_D02.bin", "assets/assets/icerik/SGK_D03.bin", "assets/assets/icerik/SGK_D04.bin", "assets/assets/icerik/SGK_D05.bin", "assets/assets/icerik/SGK_U01.bin", "assets/assets/icerik/SGK_U02.bin", "assets/assets/icerik/SGK_U03.bin", "assets/assets/icerik/SGK_U04.bin", "assets/assets/icerik/SGK_U05.bin", "assets/assets/icerik/SGK_U06.bin", "assets/assets/icerik/SGK_U07.bin", "assets/assets/icerik/SGK_U08.bin", "assets/assets/icerik/SGK_U09.bin", "assets/assets/icerik/SGK_U10.bin", "assets/assets/icerik/SPK_D01.bin", "assets/assets/icerik/SPK_D02.bin", "assets/assets/icerik/SPK_D03.bin", "assets/assets/icerik/SPK_D04.bin", "assets/assets/icerik/SPK_D05.bin", "assets/assets/icerik/SPK_U01.bin", "assets/assets/icerik/SPK_U02.bin", "assets/assets/icerik/SPK_U03.bin", "assets/assets/icerik/SPK_U04.bin", "assets/assets/icerik/SPK_U05.bin", "assets/assets/icerik/SPK_U06.bin", "assets/assets/icerik/SPK_U07.bin", "assets/assets/icerik/SPK_U08.bin", "assets/assets/icerik/SPK_U09.bin", "assets/assets/icerik/SPK_U10.bin", "assets/assets/icerik/SPK_U11.bin", "assets/assets/icerik/SPK_U12.bin", "assets/assets/icerik/SUR_D01.bin", "assets/assets/icerik/SUR_D02.bin", "assets/assets/icerik/SUR_D03.bin", "assets/assets/icerik/SUR_D04.bin", "assets/assets/icerik/SUR_D05.bin", "assets/assets/icerik/SUR_U01.bin", "assets/assets/icerik/SUR_U02.bin", "assets/assets/icerik/SUR_U03.bin", "assets/assets/icerik/SUR_U04.bin", "assets/assets/icerik/SUR_U05.bin", "assets/assets/icerik/SUR_U06.bin", "assets/assets/icerik/SUR_U07.bin", "assets/assets/icerik/SUR_U08.bin", "assets/assets/icerik/SUR_U09.bin", "assets/assets/icerik/SUR_U10.bin", "assets/assets/icerik/TDS_D01.bin", "assets/assets/icerik/TDS_D02.bin", "assets/assets/icerik/TDS_D03.bin", "assets/assets/icerik/TDS_D04.bin", "assets/assets/icerik/TDS_D05.bin", "assets/assets/icerik/TDS_U01.bin", "assets/assets/icerik/TDS_U02.bin", "assets/assets/icerik/TDS_U03.bin", "assets/assets/icerik/TDS_U04.bin", "assets/assets/icerik/TDS_U05.bin", "assets/assets/icerik/TDS_U06.bin", "assets/assets/icerik/TDS_U07.bin", "assets/assets/icerik/TDS_U08.bin", "assets/assets/icerik/TDS_U09.bin", "assets/assets/icerik/TDS_U10.bin", "assets/assets/icerik/TMS_D01.bin", "assets/assets/icerik/TMS_D02.bin", "assets/assets/icerik/TMS_D03.bin", "assets/assets/icerik/TMS_D04.bin", "assets/assets/icerik/TMS_D05.bin", "assets/assets/icerik/TMS_U01.bin", "assets/assets/icerik/TMS_U02.bin", "assets/assets/icerik/TMS_U03.bin", "assets/assets/icerik/TMS_U04.bin", "assets/assets/icerik/TMS_U05.bin", "assets/assets/icerik/TMS_U06.bin", "assets/assets/icerik/TMS_U07.bin", "assets/assets/icerik/TMS_U08.bin", "assets/assets/icerik/TMS_U09.bin", "assets/assets/icerik/TMS_U10.bin", "assets/assets/icerik/kaynaklar.bin", "assets/assets/icerik/manifest.bin", "assets/assets/simge/balance_scale.png", "assets/assets/simge/bank.png", "assets/assets/simge/bar_chart.png", "assets/assets/simge/bookmark.png", "assets/assets/simge/books.png", "assets/assets/simge/briefcase.png", "assets/assets/simge/bullseye.png", "assets/assets/simge/card_index_dividers.png", "assets/assets/simge/chart_increasing.png", "assets/assets/simge/gear.png", "assets/assets/simge/graduation_cap.png", "assets/assets/simge/high_voltage.png", "assets/assets/simge/light_bulb.png", "assets/assets/simge/locked_with_key.png", "assets/assets/simge/magnifying_glass_tilted_left.png", "assets/assets/simge/memo.png", "assets/assets/simge/newspaper.png", "assets/assets/simge/party_popper.png", "assets/assets/simge/seedling.png", "assets/assets/simge/speaker_high_volume.png", "assets/assets/simge/stopwatch.png", "assets/assets/simge/trophy.png", "assets/assets/simge/umbrella.png", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon.png", "index.html", "main.dart.js", "manifest.json", "robots.txt", "version.json"];

self.addEventListener('install', (e) => {
  // Tüm dosyalar inmeden kurulum başarılı sayılmaz: biri bile inmezse yeni sürüm
  // etkinleşmez, eski (çalışan) sürüm ve önbelleği yerinde kalır; sonraki açılışta yeniden denenir.
  e.waitUntil(caches.open(SURUM)
    .then(async (c) => {
      // Bu sürüm zaten tam inmişse (addAll ya hepsini yazar ya hiçbirini) dokunulmaz:
      // yarıda kesilen ikinci bir indirme çalışan önbelleği silmesin.
      if ((await c.keys()).length >= ON_BELLEK.length) return;
      // no-cache: tarayıcının HTTP önbelleğindeki (GitHub Pages: 10 dk) eski dosya yeni sürüme karışmasın;
      // dosya sunucuya sorulur, değişmemişse yeniden indirilmez.
      await c.addAll(ON_BELLEK.map((u) => new Request(u, { cache: 'no-cache' })));
    })
    .catch((h) => caches.delete(SURUM).then(() => { throw h; }))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  // Yalnızca bu uygulamanın eski sürümleri silinir (aynı alan adındaki başka önbelleklere dokunulmaz).
  e.waitUntil(caches.keys()
    .then((anahtarlar) => Promise.all(anahtarlar
      .filter((k) => k.startsWith(ON_EK) && k !== SURUM)
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const istek = e.request;
  if (istek.method !== 'GET') return;
  if (istek.mode === 'navigate') {
    // Sayfa: önce ağ (güncel sürüm). Ağ yoksa, 4 saniyede yanıt gelmezse ya da sunucu hata verirse
    // önbellekteki index.html; o da yoksa ağın yanıtı beklenir.
    e.respondWith((async () => {
      const ag = fetch(istek);
      ag.catch(() => {});
      const yanit = await Promise.race([ag.catch(() => null), new Promise((c) => setTimeout(() => c(null), 4000))]);
      if (yanit && yanit.status < 500) return yanit;
      return (await caches.match('index.html')) || ag;
    })());
    return;
  }
  e.respondWith(caches.match(istek).then((kayit) => kayit || fetch(istek).then((yanit) => {
    if (yanit && (yanit.ok || yanit.type === 'opaque')) {
      const kopya = yanit.clone();
      caches.open(SURUM).then((c) => c.put(istek, kopya));
    }
    return yanit;
  })));
});
