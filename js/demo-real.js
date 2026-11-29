// Demo page: the real app panel, which iframes the actual Flutter Web build
// (Parent/Driver/Kindergarten, lib/main_demo.dart) and the real Owner Portal
// (Design Preview mode) — both built on fictional demo data, no login, no
// connection to KidTrack's live system.
(function () {
  // Bump whenever owner-demo/ is rebuilt. owner-demo/index.html keeps the same
  // URL across builds, so without this a browser that cached an older build
  // keeps loading it (and its old hashed bundle) inside the iframe, even after
  // a page reload. A new query string forces a fresh copy.
  const OWNER_DEMO_VERSION = '2026-11-29';
  // Same idea for the Flutter build in app-demo/. Its file names never change
  // between builds and it registers a service worker, so a rebuild must also
  // bump the matching `?v=` in app-demo/index.html (flutter_bootstrap.js) and
  // in app-demo/flutter_bootstrap.js (mainJsPath). All three roles share one
  // URL (only the #hash differs), so switching between them stays in-page.
  const APP_DEMO_VERSION = '2026-11-29';

  const REAL_ROLE_SRC = {
    parent: `app-demo/index.html?v=${APP_DEMO_VERSION}#/parent`,
    driver: `app-demo/index.html?v=${APP_DEMO_VERSION}#/driver`,
    kindergarten: `app-demo/index.html?v=${APP_DEMO_VERSION}#/kindergarten`,
    owner: `owner-demo/index.html?v=${OWNER_DEMO_VERSION}`,
  };

  function loadRealRole(role) {
    const frame = document.getElementById('realDemoFrame');
    const openLink = document.getElementById('realDemoOpenNewTab');
    const src = REAL_ROLE_SRC[role];
    if (!frame || !src) return;
    // Only set the src when it actually changes, so switching roles doesn't
    // reload the current one.
    if (frame.getAttribute('src') !== src) frame.setAttribute('src', src);
    if (openLink) openLink.setAttribute('href', src);
    const frameWrap = frame.closest('.real-demo-frame');
    if (frameWrap) frameWrap.classList.toggle('is-browser', role === 'owner');
  }

  function initRoleTabs() {
    const tabs = document.getElementById('realRoleTabs');
    if (!tabs) return;
    tabs.querySelectorAll('[data-real-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.querySelectorAll('[data-real-role]').forEach((b) => b.classList.toggle('active', b === btn));
        loadRealRole(btn.dataset.realRole);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRoleTabs();
    loadRealRole('parent');
  });
})();
