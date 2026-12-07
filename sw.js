// Automatisch erzeugt (vite.config.ts) — nicht von Hand aendern.
const CACHE = 'hycs-4iefs3';
const FONTS = 'hycs-fonts';
const PRECACHE = ["./","./assets/index-jqsx1v4v.css","./assets/Onboarding-DsszaGs4.css","./assets/stats-Dun8oW57.css","./assets/StandingBlock-DCckgAZL.css","./assets/Ratios-BJ6eWpMk.css","./assets/hb-hub-BuPISB_S.css","./assets/index-Dlsf1V6g.js","./assets/Plan-DBxDqafB.js","./assets/Onboarding-CSAC8YDo.js","./assets/Profile-CLJ9S6fX.js","./assets/Summary-DWq7rKpd.js","./assets/TemplateEditor-BKkZadKH.js","./assets/ExerciseDetail-CpUmaNMR.js","./assets/Stats-lpaWN5tm.js","./assets/StrengthCurve-PQrFWogr.js","./assets/History-CUGGw5rG.js","./assets/Entry-BuN4JxZP.js","./assets/stats-_mZlhWGn.js","./assets/Standing-C_ET70Ia.js","./assets/Hub-B4EKL7iQ.js","./assets/AreasSheet-DoRKlj0j.js","./assets/Area-DQ94Za5B.js","./assets/StandingBlock-DvxTPgDk.js","./assets/Ratios-DPA5sOfd.js","./assets/exercise-best-CHt1je_B.js","./assets/SkillDetail-R5wqPoRm.js","./assets/HbNodeSheet-BcfK0Ii8.js","./assets/hb-lib-DnltVmWL.js","./assets/hb-hub-CZ9Sp1ds.js","./assets/Program-DTS3B1we.js","./assets/CustomPlanEditor-FjtDRTfg.js","./assets/WorkoutPlanEditor-Bwjf3DYU.js","./manifest.webmanifest","./favicon.png","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./exercise-icons/A1.webp","./exercise-icons/A2.webp","./exercise-icons/A3.webp","./exercise-icons/A4.webp","./exercise-icons/A5.webp","./exercise-icons/A6.webp","./exercise-icons/A7.webp","./exercise-icons/A8.webp","./exercise-icons/A9.webp","./exercise-icons/B1.webp","./exercise-icons/B2.webp","./exercise-icons/B3.webp","./exercise-icons/B4.webp","./exercise-icons/B5.webp","./exercise-icons/B6.webp","./exercise-icons/B7.webp","./exercise-icons/B8.webp","./exercise-icons/B9.webp","./exercise-icons/C1.webp","./exercise-icons/C2.webp","./exercise-icons/C3.webp","./exercise-icons/C4.webp","./exercise-icons/C5.webp","./exercise-icons/C6.webp","./exercise-icons/C7.webp","./exercise-icons/C8.webp","./exercise-icons/C9.webp","./exercise-icons/D1.webp","./exercise-icons/D2.webp","./exercise-icons/D3.webp","./exercise-icons/D4.webp","./exercise-icons/D5.webp","./exercise-icons/D6.webp","./exercise-icons/D7.webp","./exercise-icons/D8.webp","./exercise-icons/D9.webp","./exercise-icons/E1.webp","./exercise-icons/E2.webp","./exercise-icons/E3.webp","./exercise-icons/E4.webp","./exercise-icons/E5.webp","./exercise-icons/E6.webp","./exercise-icons/E7.webp","./exercise-icons/E8.webp","./exercise-icons/E9.webp","./exercise-icons/F1.webp","./exercise-icons/F2.webp","./exercise-icons/F3.webp","./exercise-icons/F4.webp","./exercise-icons/F5.webp","./exercise-icons/F6.webp","./exercise-icons/F7.webp","./exercise-icons/F8.webp","./exercise-icons/F9.webp","./exercise-icons/G1.webp","./exercise-icons/G2.webp","./exercise-icons/G3.webp","./exercise-icons/G4.webp","./exercise-icons/G5.webp","./exercise-icons/G6.webp","./exercise-icons/G7.webp","./exercise-icons/G8.webp","./exercise-icons/G9.webp","./exercise-icons/H1.webp","./exercise-icons/H2.webp","./exercise-icons/H3.webp","./exercise-icons/H4.webp","./exercise-icons/H5.webp","./exercise-icons/H6.webp","./exercise-icons/H7.webp","./exercise-icons/H8.webp","./exercise-icons/H9.webp","./exercise-icons/I1.webp","./exercise-icons/I2.webp","./exercise-icons/I3.webp","./exercise-icons/I4.webp","./exercise-icons/I5.webp","./exercise-icons/I6.webp","./exercise-icons/I7.webp","./exercise-icons/I8.webp","./exercise-icons/I9.webp","./exercise-icons/J1.webp","./exercise-icons/J2.webp","./exercise-icons/J3.webp","./exercise-icons/J4.webp","./exercise-icons/J5.webp","./exercise-icons/J6.webp","./exercise-icons/J7.webp","./exercise-icons/J8.webp","./exercise-icons/J9.webp","./exercise-icons/K1.webp","./exercise-icons/K2.webp","./exercise-icons/K3.webp","./exercise-icons/K4.webp","./exercise-icons/K5.webp","./exercise-icons/K6.webp","./exercise-icons/K7.webp","./exercise-icons/K8.webp","./exercise-icons/K9.webp","./exercise-icons/L1.webp","./exercise-icons/L2.webp","./exercise-icons/L3.webp","./exercise-icons/L4.webp","./exercise-icons/L5.webp","./exercise-icons/L6.webp","./exercise-icons/L7.webp","./exercise-icons/L8.webp","./exercise-icons/L9.webp"];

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
