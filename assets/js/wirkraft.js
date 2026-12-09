/* Lebensraum WIRKraft – Navigation und zurückhaltende Animationen. Keine Review- oder Formularfunktionen. */
(function () {
  'use strict';
  var knopf = document.querySelector('.menue-knopf');
  var nav = document.getElementById('hauptnavigation');
  if (knopf && nav) {
    function umschalten(offen) {
      nav.setAttribute('data-offen', offen ? 'ja' : 'nein');
      knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
    }
    knopf.addEventListener('click', function () {
      umschalten(knopf.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && knopf.getAttribute('aria-expanded') === 'true') {
        umschalten(false);
        knopf.focus();
      }
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) umschalten(false);
    });
  }
  // Kontaktformular: Anliegen per URL vorauswaehlen (z. B. kontakt.html?anliegen=kooperation).
  var anliegen = document.getElementById('k-anliegen');
  if (anliegen) {
    var wert = new URLSearchParams(window.location.search).get('anliegen');
    if (wert && anliegen.querySelector('option[value="' + wert.replace(/[^a-z]/g, '') + '"]')) anliegen.value = wert;
  }
  // Sprungziele nicht unter der klebenden Kopfzeile verstecken: Hoehe als CSS-Variable bereitstellen.
  var kopf = document.querySelector('.kopfzeile');
  function kopfhoehe() { if (kopf) document.documentElement.style.setProperty('--kopfhoehe', kopf.offsetHeight + 'px'); }
  kopfhoehe();
  window.addEventListener('resize', kopfhoehe);
  if (kopf && window.location.hash) {
    var ziel = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (ziel) window.requestAnimationFrame(function () { ziel.scrollIntoView(); });
  }
  var ziele = document.querySelectorAll('.auf');
  if (!ziele.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ziele.forEach(function (el) { el.classList.add('sichtbar'); });
    return;
  }
  var beobachter = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (eintrag) {
      if (eintrag.isIntersecting) {
        eintrag.target.classList.add('sichtbar');
        beobachter.unobserve(eintrag.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  ziele.forEach(function (el) { beobachter.observe(el); });
})();
