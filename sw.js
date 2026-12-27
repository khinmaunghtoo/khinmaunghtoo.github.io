const CACHE = 'standalone-a7244462ce03';
const FILES = ["./","apple-touch-icon.png","assets/block-puzzle-CAoA_fg2.js","assets/block-puzzle-Dgic64VA.css","assets/games/block-puzzle/backdrop.webp","assets/games/block-puzzle/best.webp","assets/games/block-puzzle/board.webp","assets/games/block-puzzle/button-soft.webp","assets/games/block-puzzle/button.webp","assets/games/block-puzzle/card-off.webp","assets/games/block-puzzle/card-on.webp","assets/games/block-puzzle/chip.webp","assets/games/block-puzzle/icon-blocks.webp","assets/games/block-puzzle/icon-classic.webp","assets/games/block-puzzle/icon-crown.webp","assets/games/block-puzzle/icon-daily.webp","assets/games/block-puzzle/icon-flame.webp","assets/games/block-puzzle/icon-play.webp","assets/games/block-puzzle/logo.webp","assets/games/block-puzzle/panel.webp","assets/games/block-puzzle/plate-mint.webp","assets/games/block-puzzle/plate-pink.webp","assets/games/block-puzzle/plate-purple.webp","assets/games/block-puzzle/ribbon.webp","assets/games/block-puzzle/rules/board.webp","assets/games/block-puzzle/rules/cube-0.webp","assets/games/block-puzzle/rules/cube-1.webp","assets/games/block-puzzle/rules/cube-2.webp","assets/games/block-puzzle/rules/cube-3.webp","assets/games/block-puzzle/rules/cube-4.webp","assets/games/block-puzzle/rules/cube-5.webp","assets/games/block-puzzle/score.webp","assets/games/block-puzzle/stat.webp","assets/index-BFrb8dX0.js","assets/index-Co5JuMuP.css","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const own = url.origin === self.location.origin;
  if (!own && !FONT_HOSTS.includes(url.hostname)) return;
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(request, { ignoreSearch: own }).then(
        (kept) =>
          kept ??
          fetch(request).then((response) => {
            if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
            return response;
          }),
      ),
    ),
  );
});
