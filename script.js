// Simple navigation toggle + contact form front-end behaviour
document.addEventListener('DOMContentLoaded', function () {
  // Nav toggle for small screens
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      nav.classList.toggle('open');
      btn.textContent = nav.classList.contains('open') ? '✕' : '☰';
    });
  }

  // Mark active link by path
  const links = Array.from(document.querySelectorAll('.nav a'));
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // Contact form (frontend only) — show success message and clear
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      status.textContent = 'Sending…';
      // simulate send
      setTimeout(() => {
        status.textContent = 'Thank you! Your message has been received. (Demo only)';
        form.reset();
      }, 700);
    });
  }
});
