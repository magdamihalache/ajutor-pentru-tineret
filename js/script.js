// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });
  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => document.body.classList.remove('nav-open'));
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Copy IBAN to clipboard
const copyIbanBtn = document.getElementById('copyIban');
if (copyIbanBtn) {
  copyIbanBtn.addEventListener('click', async () => {
    const iban = document.getElementById('ibanText').textContent.trim();
    let copied = false;
    try {
      await navigator.clipboard.writeText(iban);
      copied = true;
    } catch (err) {
      const temp = document.createElement('textarea');
      temp.value = iban;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      try {
        copied = document.execCommand('copy');
      } catch (fallbackErr) {
        copied = false;
      }
      document.body.removeChild(temp);
    }
    if (copied) {
      copyIbanBtn.classList.add('copied');
      copyIbanBtn.setAttribute('aria-label', 'IBAN copiat');
      setTimeout(() => {
        copyIbanBtn.classList.remove('copied');
        copyIbanBtn.setAttribute('aria-label', 'Copiază IBAN');
      }, 1800);
    }
  });
}

// Email and phone shown only on click (never written whole in the HTML)
document.querySelectorAll('.email-reveal').forEach(btn => {
  btn.addEventListener('click', () => {
    const link = document.createElement('a');
    if (btn.dataset.p1) {
      const phone = btn.dataset.p1 + ' ' + btn.dataset.p2;
      link.href = 'tel:' + phone.replace(/\s+/g, '');
      link.textContent = phone;
    } else {
      const address = btn.dataset.u + '@' + btn.dataset.d;
      link.href = 'mailto:' + address;
      link.textContent = address;
    }
    link.className = btn.className.replace('email-reveal', 'email-revealed');
    btn.replaceWith(link);
    link.focus();
  });
});

// Contact form (Netlify Forms)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    formStatus.className = 'form-status';
    formStatus.textContent = 'Se trimite...';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(contactForm)).toString()
      });
      if (!res.ok) throw new Error(res.status);
      contactForm.reset();
      formStatus.classList.add('is-success');
      formStatus.textContent = 'Mulțumim! Mesajul tău a ajuns la noi și îți răspundem cât de repede putem.';
    } catch (err) {
      formStatus.classList.add('is-error');
      formStatus.textContent = 'Mesajul nu a putut fi trimis. Te rugăm să încerci din nou sau să ne suni.';
    } finally {
      submitBtn.disabled = false;
    }
  });
}

// Cookie notice
const cookieBanner = document.getElementById('cookieBanner');
const cookieAcceptBtn = document.getElementById('cookieAccept');
if (cookieBanner && cookieAcceptBtn) {
  if (!localStorage.getItem('cookieNoticeDismissed')) {
    setTimeout(() => cookieBanner.classList.add('visible'), 600);
  }
  cookieAcceptBtn.addEventListener('click', () => {
    cookieBanner.classList.remove('visible');
    localStorage.setItem('cookieNoticeDismissed', '1');
  });
}
