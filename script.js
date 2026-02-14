(function () {
  'use strict';

  // ----- Scroll-triggered animations -----
  var animated = document.querySelectorAll('.animate-on-scroll');
  var observerOptions = { root: null, rootMargin: '0px 0px -80px 0px', threshold: 0.1 };

  function observeEntries(entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }

  var observer = new IntersectionObserver(observeEntries, observerOptions);
  animated.forEach(function (el) {
    observer.observe(el);
  });

  // ----- Testimonial carousel -----
  var slides = document.querySelectorAll('.testimonial-slide');
  var prevBtn = document.querySelector('.testimonial-prev');
  var nextBtn = document.querySelector('.testimonial-next');
  var currentSlide = 0;
  var autoplayInterval;

  function showTestimonial(index) {
    var n = slides.length;
    currentSlide = ((index % n) + n) % n;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === currentSlide);
      slide.style.position = i === currentSlide ? 'relative' : 'absolute';
    });
    resetTestimonialAutoplay();
  }

  function nextTestimonial() {
    showTestimonial(currentSlide + 1);
  }

  function prevTestimonial() {
    showTestimonial(currentSlide - 1);
  }

  function resetTestimonialAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(nextTestimonial, 6000);
  }

  if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);
  if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
  if (slides.length) resetTestimonialAutoplay();

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    } else if (!document.hidden && slides.length) {
      resetTestimonialAutoplay();
    }
  });

  // ----- Nav link active state on scroll -----
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    var scrollY = window.pageYOffset;
    var current = '';
    sections.forEach(function (section) {
      var top = section.offsetTop - 100;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (id && scrollY >= top && scrollY < top + height) {
        current = id;
      }
    });
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href && href.indexOf('#' + current) === 0) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', function () {
    requestAnimationFrame(updateActiveNav);
  });
  updateActiveNav();

  // ----- Appointment form submit -----
  var form = document.querySelector('.appointment-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var text = btn.textContent;
      btn.textContent = 'Envoi en cours…';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = 'Demande envoyée !';
        btn.style.background = '#2e7d32';
        setTimeout(function () {
          btn.textContent = text;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 2000);
      }, 800);
    });
  }

  // ----- Play button (video placeholder) -----
  var playBtn = document.querySelector('.play-btn');
  if (playBtn) {
    playBtn.addEventListener('click', function () {
      playBtn.classList.add('pulse');
      setTimeout(function () { playBtn.classList.remove('pulse'); }, 600);
      // In production: open modal with video or navigate to video page
    });
  }
})();
