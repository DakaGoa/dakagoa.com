/* =========================================================
   DakaGoaAudio site — interactions
   No dependencies, no network requests, no tracking.
   ========================================================= */
(function () {
  'use strict';

  var menu = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (menu && nav) {
    function showMenu (open) {
      nav.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', String(open));
    }
    menu.addEventListener('click', function () {
      showMenu(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function () { showMenu(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        showMenu(false);
        menu.focus();
      }
    });
  }

  var SKINS = ['uv-goa', 'steel', 'warm'];
  var skinCards = document.querySelectorAll('.skin-card');

  if (!skinCards.length) return;

  function setSkin (name) {
    try { document.documentElement.setAttribute('data-theme', name); } catch (e) {}
    try { localStorage.setItem('goasynth-skin', name); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('goasynth-skin'); } catch (e) {}
  if (saved && SKINS.indexOf(saved) >= 0) {
    setSkin(saved);
  }

  for (var i = 0; i < skinCards.length; i++) {
    (function (card) {
      card.addEventListener('click', function () {
        var name = card.getAttribute('data-skin');
        if (!name) return;
        setSkin(name);
        for (var j = 0; j < skinCards.length; j++) {
          skinCards[j].classList.toggle('is-active', skinCards[j] === card);
        }
      });
      if (card.getAttribute('data-skin') === saved && SKINS.indexOf(saved) >= 0) {
        card.classList.add('is-active');
      }
    })(skinCards[i]);
  }

})();
