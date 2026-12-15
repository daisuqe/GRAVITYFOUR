// Offline support for GRAVITY FOUR.
// Network first: online, every request goes to the server and the fresh copy is stored;
// offline, the stored copy is served. Only same-origin GET requests are handled.
const CACHE = 'gravityfour-offline-v1';

// Files stored on the first visit. Regenerate with `python _work/build_sw.py` after adding files.
// BEGIN ASSETS
const ASSETS = [
  "./",
  "index.html",
  "help.html",
  "style.css",
  "manifest.webmanifest",
  "yodaka.woff",
  "trophy.svg",
  "audio.js",
  "characters.js",
  "daily-cups.js",
  "game.js",
  "offline.js",
  "player.js",
  "voice.js",
  "apple-touch-icon.png",
  "favicon-16.png",
  "favicon-32.png",
  "favicon-48.png",
  "icon-192.png",
  "characters/BERI.png",
  "characters/BUBI.png",
  "characters/DAHE.png",
  "characters/DEPI.png",
  "characters/DERI.png",
  "characters/DEZO.png",
  "characters/DOLO.png",
  "characters/DOSI.png",
  "characters/FADI.png",
  "characters/FADU.png",
  "characters/FAVE.png",
  "characters/FIPE.png",
  "characters/FOBU.png",
  "characters/FOKU.png",
  "characters/FULE.png",
  "characters/GEGI.png",
  "characters/GENI.png",
  "characters/GIHI.png",
  "characters/GILA.png",
  "characters/GOHU.png",
  "characters/GOLE.png",
  "characters/GOVO.png",
  "characters/HAPE.png",
  "characters/HEDO.png",
  "characters/HEKI.png",
  "characters/HELE.png",
  "characters/HENE.png",
  "characters/HIPU.png",
  "characters/HOBE.png",
  "characters/HUNE.png",
  "characters/HUTU.png",
  "characters/KABI.png",
  "characters/KASI.png",
  "characters/KEVA.png",
  "characters/KIFA.png",
  "characters/KIGU.png",
  "characters/KOFE.png",
  "characters/KOGE.png",
  "characters/KUKA.png",
  "characters/LEKA.png",
  "characters/LEZI.png",
  "characters/LOGA.png",
  "characters/LULI.png",
  "characters/LURI.png",
  "characters/MAHA.png",
  "characters/MEBE.png",
  "characters/MEMO.png",
  "characters/MILE.png",
  "characters/MIPU.png",
  "characters/MUSI.png",
  "characters/NAZI.png",
  "characters/NEHA.png",
  "characters/NESA.png",
  "characters/NIPO.png",
  "characters/NUFU.png",
  "characters/NUSI.png",
  "characters/PESI.png",
  "characters/PIGU.png",
  "characters/PIZU.png",
  "characters/PODO.png",
  "characters/PODU.png",
  "characters/PUHE.png",
  "characters/REFA.png",
  "characters/RIFI.png",
  "characters/ROLA.png",
  "characters/RUGA.png",
  "characters/RUMI.png",
  "characters/RUTE.png",
  "characters/SAPA.png",
  "characters/SAVI.png",
  "characters/SENA.png",
  "characters/SEPA.png",
  "characters/SIPU.png",
  "characters/SOVE.png",
  "characters/SUDA.png",
  "characters/SUVA.png",
  "characters/TAFO.png",
  "characters/TAGI.png",
  "characters/TAZA.png",
  "characters/TELU.png",
  "characters/TENE.png",
  "characters/TIHI.png",
  "characters/TIHU.png",
  "characters/TONE.png",
  "characters/VAFO.png",
  "characters/VAME.png",
  "characters/VEBA.png",
  "characters/VIRO.png",
  "characters/VOHA.png",
  "characters/VONA.png",
  "characters/VOTO.png",
  "characters/VUKO.png",
  "characters/ZEKU.png",
  "characters/ZIKA.png",
  "characters/ZIRO.png",
  "characters/ZOME.png",
  "characters/ZOVO.png",
  "characters/ZOZE.png",
  "characters/ZUBE.png",
  "characters/lose.png",
  "characters/player-parts/eye1.png",
  "characters/player-parts/eye10.png",
  "characters/player-parts/eye11.png",
  "characters/player-parts/eye12.png",
  "characters/player-parts/eye13.png",
  "characters/player-parts/eye14.png",
  "characters/player-parts/eye15.png",
  "characters/player-parts/eye16.png",
  "characters/player-parts/eye17.png",
  "characters/player-parts/eye18.png",
  "characters/player-parts/eye2.png",
  "characters/player-parts/eye3.png",
  "characters/player-parts/eye4.png",
  "characters/player-parts/eye5.png",
  "characters/player-parts/eye6.png",
  "characters/player-parts/eye7.png",
  "characters/player-parts/eye8.png",
  "characters/player-parts/eye9.png",
  "characters/player-parts/mouth1.png",
  "characters/player-parts/mouth10.png",
  "characters/player-parts/mouth2.png",
  "characters/player-parts/mouth3.png",
  "characters/player-parts/mouth4.png",
  "characters/player-parts/mouth5.png",
  "characters/player-parts/mouth7.png",
  "characters/player-parts/mouth8.png",
  "characters/player-parts/mouth9.png",
  "characters/tear.png",
  "characters/win.png",
];
// END ASSETS

// Store every file under its address without ?v=..., so a versioned request finds it offline.
const cacheKey = url => {
  const clean = new URL(url, self.location.href);
  clean.search = '';
  clean.hash = '';
  return clean.href;
};

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // One missing file must not stop the rest from being stored.
    await Promise.all(ASSETS.map(async path => {
      try {
        const response = await fetch(new Request(path, { cache: 'reload' }));
        if (response.ok) await cache.put(cacheKey(path), response);
      } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('gravityfour-offline-') && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = cacheKey(request.url);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        event.waitUntil(cache.put(key, copy).catch(() => {}));
      }
      return response;
    } catch (error) {
      const stored = await cache.match(key, { ignoreSearch: true })
        || (request.mode === 'navigate' && await cache.match(cacheKey('index.html')));
      if (stored) return stored;
      throw error;
    }
  })());
});
