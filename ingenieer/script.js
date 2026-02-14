/**
 * Ingenieer – Hero carousel, featurettes, and interactions
 */

(function () {
  'use strict';

  const HERO_AUTOPLAY_MS = 6000;

  // ----- Hero carousel -----
  const heroSlides = document.querySelectorAll('.hero-slide');
  const featurettes = document.querySelectorAll('.featurette');
  const heroPrev = document.querySelector('.hero-prev');
  const heroNext = document.querySelector('.hero-next');
  let heroIndex = 0;
  let heroTimer = null;

  function setHeroSlide(index) {
    const n = heroSlides.length;
    heroIndex = ((index % n) + n) % n;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === heroIndex);
    });
    featurettes.forEach((ft, i) => {
      ft.classList.toggle('active', i === heroIndex);
    });

    resetHeroTimer();
  }

  function nextHero() {
    setHeroSlide(heroIndex + 1);
  }

  function prevHero() {
    setHeroSlide(heroIndex - 1);
  }

  function resetHeroTimer() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(nextHero, HERO_AUTOPLAY_MS);
  }

  if (heroPrev) heroPrev.addEventListener('click', prevHero);
  if (heroNext) heroNext.addEventListener('click', nextHero);

  featurettes.forEach((ft, i) => {
    ft.addEventListener('click', () => setHeroSlide(i));
  });

  if (heroSlides.length) resetHeroTimer();

  // Pause autoplay when tab not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    } else if (!document.hidden && heroSlides.length) {
      resetHeroTimer();
    }
  });

  // ----- Nav link hover / active state (optional enhancement)
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('mouseenter', function () {
      this.style.transition = 'color 0.3s ease, background 0.3s ease';
    });
  });

  // ----- Search focus animation (handled in CSS)
  // ----- Optional: smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    a.addEventListener('click', (e) => {
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
