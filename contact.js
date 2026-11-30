
/* ==========================================================
   PROJECT 01 — Contact page
   ========================================================== */
(function () {
  'use strict';

  const CONFIG = {
    SUBMIT_ENDPOINT: '/api/enquiry',
    ERROR_MSG: 'Something went wrong and your enquiry was not sent. Please try again.'
  };

  const root = document.documentElement;
  const form = document.getElementById('enquiry');
  const status = document.getElementById('form-status');
  const success = document.getElementById('success');
  const sendBtn = form.querySelector('.send');

  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.add('is-ready');
    setTimeout(() => root.classList.add('is-settled'), 2600);
  }));

  const MESSAGES = {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    service: 'Please select a service.'
  };

  function checkField(el) {
    const err = document.getElementById(el.id + '-error');
    if (!err) return true;

    const ok = el.checkValidity() &&
      (el.type !== 'email' ||
       /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()));

    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    err.textContent = ok ? '' : MESSAGES[el.id];
    err.hidden = ok;
    return ok;
  }

  const required = Array.from(form.querySelectorAll('[required]'));

  required.forEach(el => {
    el.addEventListener('blur', () => {
      if (el.value || el.getAttribute('aria-invalid')) checkField(el);
    });

    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') checkField(el);
    });

    el.addEventListener('change', () => checkField(el));
  });

  function setStatus(message, type) {
    status.textContent = message;
    status.dataset.type = type || '';
    status.hidden = !message;
  }

  function setLoading(on) {
    form.setAttribute('aria-busy', on ? 'true' : 'false');
    sendBtn.disabled = on;
    if (on) setStatus('Sending…', 'loading');
  }

  function showSuccess() {
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('');

    const invalid = required.filter(el => !checkField(el));

    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));

    setLoading(true);

    try {
      const res = await fetch(CONFIG.SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (!res.ok || result.success !== true) {
        throw new Error('Enquiry was not confirmed');
      }

      setStatus('');
      showSuccess();

    } catch (err) {
      setStatus(CONFIG.ERROR_MSG, 'error');

    } finally {
      setLoading(false);
      if (status.dataset.type === 'loading') setStatus('');
    }
  });
})();
