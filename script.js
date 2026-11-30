/* ==========================================================
   PROJECT 01 — Opening page
   ========================================================== */

(function () {
  'use strict';

  /* ---- CONFIG ------------------------------------------------
     Set DESTINATION to the real homepage when it exists,
     e.g. 'home.html' or '/home'.
     While it is empty, the page plays the transition and rests
     in a placeholder state (press Esc to return to the opening).
  ------------------------------------------------------------- */
  const CONFIG = {
    DESTINATION: '',
    TRANSITION_MS: 1700,           // matches the CSS transition length
    REDUCED_TRANSITION_MS: 500
  };

  const root = document.documentElement;
  const button = document.getElementById('enter');
  const home = document.getElementById('home');
  const stage = document.getElementById('intro-stage');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Intro sequence ---- */
  function startIntro() {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.classList.add('is-ready');
      const total = reduced.matches ? 600 : 5200;   // intro length + button fade
      window.setTimeout(() => root.classList.add('is-settled'), total);
    }));
  }

  if (document.fonts && document.fonts.ready) {
    // Wait briefly for the web font so the heading never visibly swaps.
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(startIntro);
  } else {
    startIntro();
  }

  /* ---- Transition ---- */
  let leaving = false;

  function enter() {
    if (leaving) return;
    leaving = true;
    button.disabled = true;

    const rect = button.getBoundingClientRect();
    root.style.setProperty('--ox', (rect.left + rect.width / 2) + 'px');
    root.style.setProperty('--oy', (rect.top + rect.height / 2) + 'px');
    root.classList.add('is-leaving');

    const wait = reduced.matches ? CONFIG.REDUCED_TRANSITION_MS : CONFIG.TRANSITION_MS;

    window.setTimeout(() => {
      if (CONFIG.DESTINATION) {
        window.location.href = CONFIG.DESTINATION;
      } else {
        // Placeholder state: homepage not built yet.
        showHome();
        document.dispatchEvent(new CustomEvent('project01:entered'));
      }
    }, wait);
  }

  function showHome() {
    root.classList.add('is-entered');
    stage.inert = true; home.inert = false;
    const t = document.getElementById('home-title'); if (t) t.focus({ preventScroll: true });
  }

  function hideHome() {
    root.classList.remove('is-leaving', 'is-entered', 'is-direct');
    stage.inert = false; home.inert = true;
  }

  // Direct access for development: index.html#home skips the opening.
  if (location.hash === '#home') {
    root.classList.add('is-direct', 'is-leaving');
    leaving = true;
    showHome();
  }

  function reset() {
    if (!root.classList.contains('is-entered')) return;
    hideHome();
    button.disabled = false;
    leaving = false;
    button.focus();
  }

  button.addEventListener('click', enter);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') reset(); });

  // Back/forward cache: restore the opening if the visitor returns.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) { hideHome(); button.disabled = false; leaving = false; }
  });
})();