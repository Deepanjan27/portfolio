/* ============================================================
   CONTACT PAGE JS  —  deepanjan-portfolio / contact.js
   ============================================================ */

(function () {
  'use strict';

  /* ── Checkbox Toggle ── */
  document.querySelectorAll('.cf-checkbox').forEach((cb) => {
    cb.addEventListener('click', () => cb.classList.toggle('checked'));
  });

  /* ── Inline Validation helpers ── */
  function showError(input, msg) {
    input.classList.add('error');
    let err = input.parentElement.querySelector('.cf-error-msg');
    if (!err) {
      err = document.createElement('span');
      err.className = 'cf-error-msg';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
    err.classList.add('show');
  }

  function clearError(input) {
    input.classList.remove('error');
    const err = input.parentElement.querySelector('.cf-error-msg');
    if (err) err.classList.remove('show');
  }

  /* ── Live validation on blur ── */
  const nameInput  = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const msgInput   = document.getElementById('message');

  if (nameInput) {
    nameInput.addEventListener('blur', () => {
      if (!nameInput.value.trim()) showError(nameInput, '// Name is required');
      else clearError(nameInput);
    });
    nameInput.addEventListener('input', () => { if (nameInput.value.trim()) clearError(nameInput); });
  }

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) showError(emailInput, '// Email is required');
      else if (!re.test(emailInput.value)) showError(emailInput, '// Enter a valid email');
      else clearError(emailInput);
    });
    emailInput.addEventListener('input', () => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (re.test(emailInput.value)) clearError(emailInput);
    });
  }

  if (msgInput) {
    msgInput.addEventListener('blur', () => {
      if (!msgInput.value.trim()) showError(msgInput, '// Message is required');
      else clearError(msgInput);
    });
    msgInput.addEventListener('input', () => { if (msgInput.value.trim()) clearError(msgInput); });
  }

  /* ── Form Submission — wired to FormSubmit.co ── */
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      /* Validate all required fields first */
      let valid = true;
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput.value.trim()) { showError(nameInput, '// Name is required'); valid = false; }
      if (!emailInput.value.trim()) { showError(emailInput, '// Email is required'); valid = false; }
      else if (!re.test(emailInput.value)) { showError(emailInput, '// Enter a valid email'); valid = false; }
      if (!msgInput.value.trim()) { showError(msgInput, '// Message is required'); valid = false; }

      if (!valid) return;

      const btn = form.querySelector('.submit-btn');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      /* ── Real send via FormSubmit.co ──
         Replace YOUR_EMAIL below with deepanjanpaul27@gmail.com
         First submission will ask to confirm your email — do that once.
      ── */
      const formData = new FormData(form);

      // Collect checked services
      const checked = [...document.querySelectorAll('.cf-checkbox.checked span')]
        .map(s => s.textContent).join(', ');
      if (checked) formData.append('services', checked);

      fetch('https://formsubmit.co/ajax/deepanjanpaul27@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: formData
      })
        .then((res) => res.json())
        .then((data) => {
          btn.textContent = originalText;
          btn.disabled = false;

          if (data.success === 'true' || data.success === true) {
            if (successMsg) {
              successMsg.style.display = 'block';
              successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            form.reset();
            document.querySelectorAll('.cf-checkbox').forEach((cb) => cb.classList.remove('checked'));
            setTimeout(() => { if (successMsg) successMsg.style.display = 'none'; }, 6000);
          } else {
            btn.textContent = 'Try Again ✦';
            alert('Something went wrong. Please email me directly at deepanjanpaul27@gmail.com');
          }
        })
        .catch(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          alert('Network error. Please email me directly at deepanjanpaul27@gmail.com');
        });
    });
  }

})();
