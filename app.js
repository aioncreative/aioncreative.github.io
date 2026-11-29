(() => {
  const q = new URLSearchParams(location.search);
  const FLAT = q.has('flat');
  if (FLAT) {
    document.body.classList.add('flat');
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
  }
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // nav scrolled state
  const nav = document.getElementById('nav');
  const navCheck = () => nav.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', navCheck, { passive: true });
  navCheck();

  // mobile menu
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  // scroll-spy for nav tabs
  const spySections = ['work', 'services', 'process', 'offer', 'locked']
    .map(id => document.getElementById(id)).filter(Boolean);
  const tabs = [...document.querySelectorAll('.nav-tabs a')];
  const spy = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        tabs.forEach(t => t.classList.toggle('active', t.dataset.spy === e.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  spySections.forEach(s => spy.observe(s));

  // reveals
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        const d = parseFloat(e.target.dataset.d || 0);
        setTimeout(() => e.target.classList.add('in'), FLAT ? 0 : d * 1000);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // frame zoom-in on approach
  const zio = new IntersectionObserver(es => {
    es.forEach(e => e.target.classList.toggle('zoomed', e.isIntersecting || FLAT));
  }, { threshold: 0.25 });
  document.querySelectorAll('.frame.zoom').forEach(el => zio.observe(el));

  // rAF parallax + drift
  const plx = [...document.querySelectorAll('[data-plx] .frame img')];
  const drifts = [...document.querySelectorAll('[data-drift]')];
  const g1 = document.querySelector('.g1');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (FLAT || RM) return;
      const vh = innerHeight;
      plx.forEach(img => {
        const r = img.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.transform = `scale(1.1) translateY(${p * -5}%)`;
      });
      drifts.forEach(el => {
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translateX(${p * -7}vw)`;
      });
      if (g1) g1.style.translate = `0 ${scrollY * 0.05}px`;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // debug hooks
  if (q.has('y')) setTimeout(() => scrollTo(0, parseInt(q.get('y'), 10) || 0), 60);
  if (q.has('from')) {
    const els = document.querySelectorAll('body > header, body > section, body > div.marquee');
    const n = parseInt(q.get('from'), 10) || 0;
    els.forEach((el, i) => { if (i < n) el.style.display = 'none'; });
  }
  if (q.has('allin')) document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
})();

/* v4 — hero parallax */
(() => {
  const bg = document.getElementById('heroBg');
  if (!bg) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FLAT = new URLSearchParams(location.search).has('flat');
  if (RM || FLAT) return;
  let ticking = false;
  const on = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = Math.min(scrollY, innerHeight);
      bg.style.transform = `translateY(${y * 0.22}px)`;
    });
  };
  addEventListener('scroll', on, { passive: true });
  on();
})();

/* v4 — before/after slider */
(() => {
  const ba = document.getElementById('ba');
  if (!ba) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FLAT = new URLSearchParams(location.search).has('flat');
  let pos = 50, dragging = false, touched = false;
  const set = p => {
    pos = Math.min(94, Math.max(6, p));
    ba.style.setProperty('--pos', pos + '%');
    ba.setAttribute('aria-valuenow', Math.round(pos));
  };
  const fromEvent = e => {
    const r = ba.getBoundingClientRect();
    set((e.clientX - r.left) / r.width * 100);
  };
  ba.addEventListener('pointerdown', e => {
    touched = true; dragging = true;
    ba.setPointerCapture(e.pointerId);
    fromEvent(e);
  });
  ba.addEventListener('pointermove', e => { if (dragging) fromEvent(e); });
  ['pointerup', 'pointercancel'].forEach(ev => ba.addEventListener(ev, () => { dragging = false; }));
  ba.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { touched = true; set(pos - 4); e.preventDefault(); }
    if (e.key === 'ArrowRight') { touched = true; set(pos + 4); e.preventDefault(); }
  });

  const before = document.getElementById('baBefore');
  const after = document.getElementById('baAfter');
  const line = document.getElementById('baLine');
  document.querySelectorAll('.ba-pill').forEach(p => p.addEventListener('click', () => {
    document.querySelectorAll('.ba-pill').forEach(x => x.classList.toggle('active', x === p));
    ba.classList.add('swap');
    setTimeout(() => {
      before.src = p.dataset.b; before.alt = p.dataset.ab;
      after.src = p.dataset.a; after.alt = p.dataset.aa;
      line.textContent = p.dataset.l;
      ba.classList.remove('swap');
    }, 170);
  }));

  if (!RM && !FLAT) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => {
        if (!e.isIntersecting || touched) return;
        io.disconnect();
        setTimeout(() => {
          const t0 = performance.now(), dur = 2400;
          const tick = now => {
            if (touched || dragging) return;
            const t = Math.min(1, (now - t0) / dur);
            const ease = t * t * (3 - 2 * t);
            set(50 + Math.sin(ease * Math.PI * 2) * 16);
            if (t < 1) requestAnimationFrame(tick); else set(50);
          };
          requestAnimationFrame(tick);
        }, 450);
      });
    }, { threshold: 0.45 });
    io.observe(ba);
  }
})();
