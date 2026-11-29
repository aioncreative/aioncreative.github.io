(() => {
  const q = new URLSearchParams(location.search);
  const FLAT = q.has('flat');
  if (FLAT) {
    document.body.classList.add('flat');
    document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
  }
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // hero word cascade
  const h = document.getElementById('heroHeadline');
  if (h && !FLAT && !RM) {
    const nodes = [...h.childNodes];
    h.textContent = '';
    let i = 0;
    const wrap = (text, grad) => {
      text.split(/(\s+)/).forEach(tok => {
        if (!tok.trim()) { h.appendChild(document.createTextNode(tok)); return; }
        const w = document.createElement('span');
        w.className = 'w';
        const inner = document.createElement('i');
        if (grad) inner.className = 'grad-aurora';
        inner.style.animationDelay = (0.12 + i * 0.07) + 's';
        inner.textContent = tok;
        w.appendChild(inner);
        h.appendChild(w);
        i++;
      });
    };
    nodes.forEach(n => {
      if (n.nodeType === 3) wrap(n.textContent, false);
      else wrap(n.textContent, true);
    });
  }

  // nav appears after slight scroll or immediately at top after load
  const nav = document.getElementById('nav');
  const navCheck = () => nav.classList.toggle('show', scrollY > 40 || FLAT);
  addEventListener('scroll', navCheck, { passive: true });
  setTimeout(() => { if (scrollY <= 40) nav.classList.add('show'); }, 900);
  navCheck();

  // reveals
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        const d = parseFloat(e.target.dataset.d || 0);
        setTimeout(() => e.target.classList.add('in'), FLAT ? 0 : d * 1000);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // frame zoom-in on approach
  const zio = new IntersectionObserver(es => {
    es.forEach(e => {
      e.target.classList.toggle('zoomed', e.isIntersecting || FLAT);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.frame.zoom').forEach(el => zio.observe(el));

  // rAF parallax + drift
  const plx = [...document.querySelectorAll('[data-plx] .frame img')];
  const drifts = [...document.querySelectorAll('[data-drift]')];
  const blobs = [...document.querySelectorAll('.blob')];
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
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -0.5..0.5ish
        img.style.transform = `scale(1.12) translateY(${p * -6}%)`;
      });
      drifts.forEach(el => {
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translateX(${p * -8}vw)`;
      });
      const y = scrollY;
      if (blobs[0]) blobs[0].style.translate = `0 ${y * 0.06}px`;
      if (blobs[1]) blobs[1].style.translate = `0 ${y * -0.04}px`;
      if (blobs[2]) blobs[2].style.translate = `0 ${y * 0.03}px`;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // debug: jump to a scroll position, mark all in
  if (q.has('y')) setTimeout(() => scrollTo(0, parseInt(q.get('y'), 10) || 0), 60);
  if (q.has('allin')) document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
})();
