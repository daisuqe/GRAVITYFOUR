// Offline mode switch (help page). Off by default.
// On: register the service worker so the game is stored for offline play.
// Off: remove this game's service worker and its stored files.
(() => {
  'use strict';
  const KEY = 'gravityfour-offline';
  const supported = 'serviceWorker' in navigator && /^https?:$/.test(location.protocol);
  const scope = new URL('./', location.href).href;
  const enabled = () => { try { return localStorage.getItem(KEY) === 'on'; } catch { return false; } };

  async function apply(on) {
    if (!supported) return;
    if (on) {
      await navigator.serviceWorker.register('sw.js');
      return;
    }
    // Only this game's registration: other apps on the same site keep theirs.
    for (const registration of await navigator.serviceWorker.getRegistrations()) {
      if (registration.scope === scope) await registration.unregister();
    }
    if (window.caches) {
      for (const name of await caches.keys()) {
        if (name.startsWith('gravityfour-offline-')) await caches.delete(name);
      }
    }
  }

  function set(on) {
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {}
    return apply(on).catch(() => {});
  }

  window.GravityFourOffline = { supported, enabled, set };
  apply(enabled()).catch(() => {});
})();
