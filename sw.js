// Keeps the game working without a signal, and holds an update back until the player says yes.
importScripts('version.js');
const PREFIX = APP.id + '-', CACHE = PREFIX + APP.version;
const FILES = ['./', 'index.html', 'kit.css', 'style.css', 'theme.js', 'version.js', 'checks.js', 'kit.js', 'names.js', 'snapshot.js', 'working.js', 'working.css', 'vote.js', 'vote.css', 'back.css', 'beta.js', 'art.js', 'looks.js', 'wardrobe.js', 'data.js', 'harvest.js', 'chats.js', 'phaser.min.js', 'world.js', 'pins.js', 'journal.js', 'days.js', 'home.js', 'cafe.js', 'senses.js', 'street.js', 'cook.js', 'animals.js', 'photos.js', 'party.js', 'rooms.js', 'furniture.js', 'pride.js', 'park.js', 'games.js', 'workers.js', 'snags.js', 'friends.js', 'guides.js', 'family.js', 'bank.js', 'bike.js', 'budget.js', 'prices.js', 'seats.js', 'folk2.js', 'center.js', 'sensory.js', 'classes.js', 'callouts.js', 'chores.js', 'outdoor.js', 'beach.js', 'meals.js', 'bake.js', 'screens.js', 'game.js', 'chat.js', 'sure.js', 'back.js', 'qr.svg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fredoka.woff2',
  'font-figtree.woff2', 'font-lexend.woff2', 'font-atkinson-400.woff2', 'font-atkinson-700.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));

// clears this game's old copies only: other apps at the same address keep theirs
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', e => {
  if (e.data === 'about') e.ports[0].postMessage(APP);
  if (e.data === 'update') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const key = r.mode === 'navigate' ? 'index.html' : r.url, cache = await caches.open(CACHE);
    let hit = await cache.match(key, { ignoreSearch: true });
    if (!hit) {
      hit = await fetch(key);
      if (hit.ok) await cache.put(key, hit.clone());
    }
    return hit;
  })());
});
