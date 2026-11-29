(function () {
  let io = null;
  let rafCount = 0;

  function reveal(root) {
    const els = (root || document).querySelectorAll('[data-rv]:not(.on),[data-line]:not(.on)');
    if (document.documentElement.dataset.calm === '1' || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('on'));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
    }
    els.forEach((el) => io.observe(el));
  }

  function counters() {
    const els = document.querySelectorAll('.cnt');
    const calm = document.documentElement.dataset.calm === '1';
    const start = performance.now();
    cancelAnimationFrame(rafCount);
    const step = (now) => {
      const t = calm ? 1 : Math.min(1, (now - start) / 2000);
      const e = 1 - Math.pow(1 - t, 3);
      els.forEach((el) => {
        const from = Number(el.dataset.from);
        const to = Number(el.dataset.to);
        el.textContent = String(Math.round(from + (to - from) * e));
      });
      if (t < 1) rafCount = requestAnimationFrame(step);
    };
    rafCount = requestAnimationFrame(step);
  }

  function clock() {
    const el = document.getElementById('clock');
    if (!el) return;
    el.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Riyadh' });
  }

  function progress() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const bar = document.getElementById('progress');
        if (!bar) return;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + '%';
      });
    }, { passive: true });
  }

  function intro(onDone) {
    const calm = document.documentElement.dataset.calm === '1';
    let seen = false;
    try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (e) {}
    if (calm || seen) { onDone(); return; }
    const wrap = document.createElement('div');
    wrap.innerHTML = window.TPL.intro();
    const el = wrap.firstElementChild;
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      el.classList.add('open');
      document.body.style.overflow = '';
      try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
      setTimeout(onDone, 250);
      setTimeout(() => el.remove(), 1300);
    };
    el.querySelector('[data-action="skip-intro"]').addEventListener('click', finish);
    setTimeout(finish, 2500);
  }

  window.FX = { reveal, counters, clock, progress, intro };
})();
