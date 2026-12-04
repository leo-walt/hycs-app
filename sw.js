// Automatisch erzeugt (vite.config.ts) — nicht von Hand aendern.
const CACHE = 'hycs-ifj1yo';
const FONTS = 'hycs-fonts';
const PRECACHE = ["./","./assets/index-DxVx740N.css","./assets/Onboarding-vlZrZq7I.css","./assets/stats-UZOkeV3u.css","./assets/StandingBlock-CGyCxDEl.css","./assets/Ratios-WOFQBdUT.css","./assets/hb-hub-CNfi7LuU.css","./assets/index-C3YY_HhS.js","./assets/Plan-D-SVms-4.js","./assets/Onboarding-DLfdQBWF.js","./assets/Profile-D40Wx_Ep.js","./assets/Summary-BHOhYRon.js","./assets/TemplateEditor-kNruGBQp.js","./assets/ExerciseDetail-C8mqaUNt.js","./assets/Stats-zGmcEI3-.js","./assets/StrengthCurve-DkYIuOYm.js","./assets/History-DS_1yR-x.js","./assets/Entry-DqZv1jCO.js","./assets/stats-r59Y13IQ.js","./assets/Standing-ElYzbhAB.js","./assets/Hub-BjlQW_Gw.js","./assets/AreasSheet-Us0IN95D.js","./assets/Area-BhBwlzTz.js","./assets/StandingBlock-CKZc6RO8.js","./assets/Ratios-D6r1gjQC.js","./assets/exercise-best-CMdABFmH.js","./assets/SkillDetail-Bz4XN4Vp.js","./assets/HbNodeSheet-DgOl2zHL.js","./assets/hb-lib-DoRkqXDy.js","./assets/hb-hub-DsMe-bHW.js","./assets/Program-TxUB_-hI.js","./assets/CustomPlanEditor-Ck0lQA3p.js","./assets/WorkoutPlanEditor-CvRNaPTn.js","./manifest.webmanifest","./favicon.png","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Schriften (Google Fonts): aus dem Cache, im Hintergrund auffrischen.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Seitenaufruf: immer die App-Huelle (Single-Page-App), Netz zuerst, offline aus dem Cache.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./', { ignoreSearch: true, ignoreVary: true })));
    return;
  }
  // Gebaute Dateien: Cache zuerst (ignoreVary: der Server schickt "Vary: Origin", Modul-Skripte senden Origin mit).
  e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req)));
});
