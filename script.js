/* ============================================================
   MINUTO VERDE — script.js
   Shared JS · Navigation · Animations · Utilities
   ============================================================ */

(function () {
  'use strict';

  /* ── NAVIGATION ── */
  const nav = document.querySelector('.nav');
  const ham = document.querySelector('.nav-ham');
  const mobileMenu = document.querySelector('.nav-mobile');

  // Sticky shadow
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // Hamburger
  if (ham && mobileMenu) {
    ham.addEventListener('click', () => {
      const isOpen = ham.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      ham.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        ham.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ── COUNTER ANIMATION ── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || el.textContent);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1600;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = target * ease;
      el.textContent = prefix + (Number.isInteger(target)
        ? Math.round(value).toLocaleString('pt')
        : value.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          io2.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => {
      c.dataset.target = parseFloat(c.textContent);
      io2.observe(c);
    });
  }

  /* ── FILTER TABS (blog) ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* ── NEWSLETTER FORM ── */
  document.querySelectorAll('.nl-form').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button');
      const input = this.querySelector('input');
      if (!input.value) return;
      btn.textContent = 'A subscrever…';
      btn.style.opacity = '.7';
      setTimeout(() => {
        btn.textContent = 'Subscrito ✓';
        btn.style.background = '#fff';
        btn.style.opacity = '1';
        input.value = '';
      }, 1400);
    });
  });

  /* ── CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('.submit-btn');
      btn.textContent = 'A enviar…';
      btn.style.opacity = '.7';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Enviado ✓';
        btn.style.background = 'var(--gl)';
        btn.style.opacity = '1';
        const msg = document.getElementById('successMsg');
        if (msg) {
          msg.style.display = 'block';
          msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 1500);
    });
  }

  /* ── DONATION FORM ── */
  const donationForm = document.getElementById('donationForm');
  if (donationForm) {
    // Amount buttons
    let selectedAmount = '15000';
    document.querySelectorAll('.amount-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        selectedAmount = this.dataset.value;
        const customWrap = document.getElementById('customAmountWrap');
        if (customWrap) customWrap.style.display = selectedAmount === 'outro' ? 'block' : 'none';
        updateDonateBtn();
      });
    });

    // Frequency buttons
    document.querySelectorAll('.freq-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.freq-btn').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
      });
    });

    // Payment methods
    document.querySelectorAll('.pay-method').forEach(el => {
      el.addEventListener('click', function () {
        document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
      });
    });

    // Update button label
    function updateDonateBtn() {
      const label = document.getElementById('donateAmountLabel');
      if (!label) return;
      if (selectedAmount === 'outro') {
        const v = document.getElementById('customAmount')?.value;
        label.textContent = v ? parseInt(v).toLocaleString('pt') + ' Kz' : 'valor personalizado';
      } else {
        label.textContent = parseInt(selectedAmount).toLocaleString('pt') + ' Kz';
      }
    }

    const customInput = document.getElementById('customAmount');
    if (customInput) customInput.addEventListener('input', updateDonateBtn);

    // Submit
    donationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('.donate-btn');
      btn.innerHTML = 'A processar… ⏳';
      btn.style.opacity = '.7';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '✅ Obrigado pelo seu apoio!';
        btn.style.background = 'var(--gm)';
        btn.style.opacity = '1';
        const bar = document.getElementById('progressBar');
        if (bar) bar.style.width = '74%';
        btn.disabled = false;
      }, 2000);
    });
  }

  /* ── FAQ ACCORDION ── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ── LAZY LOADING IMAGES ── */
  document.querySelectorAll('img[data-src]').forEach(img => {
    const io3 = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.src = e.target.dataset.src;
          e.target.removeAttribute('data-src');
          io3.unobserve(e.target);
        }
      });
    });
    io3.observe(img);
  });

  /* ── PROGRESS BARS (animate on reveal) ── */
  document.querySelectorAll('.progress-bar-fill[data-width]').forEach(bar => {
    const io4 = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
          io4.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });
    io4.observe(bar);
  });

})();
