/* ============================================================
   MAIN JS  —  deepanjan-portfolio / main.js
   ============================================================ */

(function () {
  'use strict';

  /* ── Custom Cursor (mouse-only) ── */
  const cur = document.getElementById('cur');
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (cur && !isTouch) {
    document.addEventListener('mousemove', (e) => {
      cur.style.left = e.clientX + 'px';
      cur.style.top  = e.clientY + 'px';
    });

    const hoverTargets = 'a, button, .fact-card, .sk-card, .proj-card, .pcard, .social-btn, .social-card, .faq-item, .value-card, .outside-card, .direct-link, .cf-checkbox, input, textarea, select, .filter-btn, .pcard-link, #scrollTop';

    document.querySelectorAll(hoverTargets).forEach((el) => {
      el.addEventListener('mouseenter', () => cur.classList.add('hover'));
      el.addEventListener('mouseleave', () => cur.classList.remove('hover'));
    });

    document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; });
  }

  /* ── Scroll Reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('up'); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  /* ── Smooth Scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── Mobile Nav Hamburger with X animation ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Auto nav active state from current page ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Auto footer year ── */
  document.querySelectorAll('.foot-logo').forEach((el) => {
    el.textContent = el.textContent.replace(/20\d\d/, new Date().getFullYear());
  });

  /* ── Scroll-to-top button ── */
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Fix ticker seamless loop: ensure content is doubled ── */
  document.querySelectorAll('.ticker-track').forEach((track) => {
    const inner = track.innerHTML.trim();
    // Only double if not already done
    if (!track.dataset.doubled) {
      track.innerHTML = inner + inner;
      track.dataset.doubled = '1';
    }
  });

  /* ── Init proj-count on projects page ── */
  const countEl = document.querySelector('.proj-count');
  const allCards = document.querySelectorAll('.pcard');
  if (countEl && allCards.length) {
    countEl.textContent = `// Showing ${allCards.length} projects`;
  }

})();
