(() => {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    toggle.querySelector('use').setAttribute('href', '#i-menu');
  }));

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = [...nav.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  const kitSelect = document.getElementById('quote-kit');
  document.querySelectorAll('[data-kit]').forEach(link => {
    link.addEventListener('click', () => {
      if (kitSelect) kitSelect.value = link.dataset.kit;
    });
  });

  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const label = form.dataset.form === 'partnership' ? 'Partnership enquiry' : 'Bulk order / quote enquiry';
      const lines = [`Hello CannaKit, I would like to send a ${label}:`, ''];
      data.forEach((value, key) => {
        if (String(value).trim()) lines.push(`${key.charAt(0).toUpperCase()}${key.slice(1)}: ${value}`);
      });
      const url = `https://wa.me/923000000000?text=${encodeURIComponent(lines.join('\n'))}`;
      form.querySelector('.form-status').textContent = 'Opening WhatsApp with your enquiry…';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });
})();
