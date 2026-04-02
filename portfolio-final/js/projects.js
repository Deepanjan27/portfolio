/* ============================================================
   PROJECTS PAGE JS
   deepanjan-portfolio / projects.js
   ============================================================ */

(function () {
  'use strict';

  /* ── Project Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.pcard');
  const countEl    = document.querySelector('.proj-count');

  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        // Active state
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        let visibleCount = 0;

        cards.forEach((card) => {
          const cats = card.dataset.cat || '';
          const show = filter === 'all' || cats.includes(filter);

          card.style.opacity        = show ? '1' : '0.15';
          card.style.pointerEvents  = show ? 'auto' : 'none';
          card.style.transform      = show ? '' : 'scale(0.97)';
          card.style.transition     = 'opacity 0.3s ease, transform 0.3s ease';

          if (show) visibleCount++;
        });

        // Update count
        if (countEl) {
          const label = filter === 'all' ? 'all' : filter.replace('-', ' ');
          countEl.textContent = `// Showing ${visibleCount} ${label} project${visibleCount !== 1 ? 's' : ''}`;
        }

        // Handle featured card grid span
        const featured = document.querySelector('.pcard.featured');
        if (featured) {
          const cats = featured.dataset.cat || '';
          const show = filter === 'all' || cats.includes(filter);
          featured.style.gridColumn = show ? 'span 2' : 'span 1';
        }
      });
    });
  }

})();
