/* ============================================================
   ABOUT PAGE JS
   deepanjan-portfolio / about.js
   ============================================================ */

(function () {
  'use strict';

  /* ── Animate Skill Bars on scroll into view ── */
  const skillRows = document.querySelector('.skill-rows');

  if (skillRows) {
    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.sr-fill').forEach((bar) => {
              bar.style.width = bar.dataset.pct + '%';
            });
            barObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    barObs.observe(skillRows);
  }

})();
