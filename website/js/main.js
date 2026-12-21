/* ============================================================
   FitnessbyKSR — main.js
   ============================================================ */

// ── Navbar scroll shadow ──
(function () {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── Mobile menu toggle ──
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('hidden');
    if (open) {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    } else {
      menu.classList.remove('hidden');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.add('hidden');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ── FAQ accordion ──
(function () {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // close all
      items.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

// ── Active nav link ──
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Contact form submission ──
// Sends enquiries to Kallum's inbox via FormSubmit (formsubmit.co).
(function () {
  const FORM_EMAIL = 'kallum@fitnessbyksr.com';
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const btn = form.querySelector('[type="submit"]');
  const label = btn.textContent;
  if (new URLSearchParams(location.search).get('sent') === '1' && status) {
    status.textContent = "Thanks — your message is in. Kallum will be in touch within 24 hours.";
    status.className = 'form-status ok';
  }
  form.addEventListener('submit', async e => {
    if (!window.fetch) return; // old browsers: normal form post
    e.preventDefault();
    if (!form.reportValidity()) return;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + FORM_EMAIL, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error(data.message || 'Send failed');
      form.reset();
      btn.textContent = 'Sent!';
      status.textContent = "Thanks — your message is in. Kallum will be in touch within 24 hours.";
      status.className = 'form-status ok';
      if (typeof gtag === 'function') gtag('event', 'generate_lead', { method: 'contact_form' });
    } catch (err) {
      btn.disabled = false;
      btn.textContent = label;
      status.innerHTML = 'Sorry, that didn\'t send. Please email <a href="mailto:' + FORM_EMAIL + '">' + FORM_EMAIL + '</a> instead.';
      status.className = 'form-status err';
    }
  });
})();

// ── Footer year ──
document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

// ── Intersection Observer for fade-in ──
(function () {
  if (!('IntersectionObserver' in window)) return;
  const els = document.querySelectorAll('.card, .testimonial-card, .blog-card, .timeline-item');
  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();
