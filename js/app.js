(function () {
  const C = window.CONTENT;
  const T = window.TPL;
  const app = document.getElementById('app');
  const html = document.documentElement;

  let savedTheme = null;
  let savedLang = null;
  try { savedTheme = localStorage.getItem('theme'); savedLang = localStorage.getItem('lang'); } catch (e) {}
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;

  const a = window.A11Y.load();
  const state = {
    theme: savedTheme || (prefersLight ? 'light' : 'dark'),
    lang: savedLang || 'ar',
    filter: 'all',
    skTab: 0,
    menuOpen: false,
    a11yOpen: false,
    scale: a.scale,
    contrast: a.contrast,
    calm: a.calm,
    open: null,
    ready: false
  };

  const t = () => C.ui[state.lang];

  function applyRoot() {
    html.dataset.theme = state.theme;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t().pageTitle;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = state.theme === 'dark' ? '#0C0B0A' : '#F3F3F1';
    window.A11Y.apply(state);
  }

  function renderChrome() {
    const el = document.getElementById('chrome');
    if (el) el.innerHTML = T.header(t(), state) + T.a11yPanel(t(), state);
  }

  function renderAll() {
    applyRoot();
    app.innerHTML = T.page(C, state.lang, t(), state);
    if (state.ready) app.classList.add('ready');
    window.FX.clock();
    window.FX.reveal();
    if (state.ready) window.FX.counters();
    renderCase();
  }

  function renderRows() {
    const el = document.getElementById('rows');
    if (el) el.innerHTML = T.projectRows(C, state.lang, t(), state);
    document.querySelectorAll('[data-action="filter"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === state.filter)));
  }

  function renderSkills() {
    const el = document.getElementById('skill-rows');
    if (el) el.innerHTML = T.skillRows(C, state.lang, state);
    document.querySelectorAll('[data-action="sktab"]').forEach((b) => b.setAttribute('aria-selected', String(Number(b.dataset.k) === state.skTab)));
  }

  let lastFocus = null;
  function renderCase() {
    const old = document.getElementById('case');
    if (old) old.remove();
    if (state.open === null) {
      document.body.style.overflow = '';
      return;
    }
    const wrap = document.createElement('div');
    wrap.innerHTML = T.caseStudy(C, state.lang, t(), state.open);
    const el = wrap.firstElementChild;
    app.appendChild(el);
    document.body.style.overflow = 'hidden';
    el.scrollTop = 0;
    el.focus({ preventScroll: true });
  }

  function idFromHash() {
    const m = location.hash.match(/^#project-(.+)$/);
    if (!m) return null;
    const i = C.projects.findIndex((p) => p.id === m[1]);
    return i >= 0 ? i : null;
  }

  function openCase(i) {
    lastFocus = document.activeElement;
    location.hash = 'project-' + C.projects[i].id;
  }

  function closeCase() {
    if (idFromHash() !== null) {
      history.pushState('', document.title, location.pathname + location.search);
    }
    state.open = null;
    renderCase();
    const sec = document.getElementById('projects');
    if (sec) sec.scrollIntoView({ block: 'start' });
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', () => {
    const i = idFromHash();
    if (i !== null) {
      state.open = i;
      renderCase();
    } else if (state.open !== null) {
      state.open = null;
      renderCase();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (state.open !== null) closeCase();
    else if (state.a11yOpen) { state.a11yOpen = false; renderChrome(); }
    else if (state.menuOpen) { state.menuOpen = false; renderChrome(); }
  });

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action;
    const n = C.projects.length;
    if (act === 'theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', state.theme); } catch (err) {}
      applyRoot();
      renderChrome();
    } else if (act === 'lang') {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('lang', state.lang); } catch (err) {}
      state.menuOpen = false;
      renderAll();
    } else if (act === 'menu') {
      state.menuOpen = !state.menuOpen;
      renderChrome();
    } else if (act === 'close-menu') {
      state.menuOpen = false;
      renderChrome();
    } else if (act === 'a11y') {
      state.a11yOpen = !state.a11yOpen;
      renderChrome();
    } else if (act === 'size') {
      state.scale = Number(el.dataset.v);
      window.A11Y.save(state);
      applyRoot();
      renderChrome();
    } else if (act === 'contrast') {
      state.contrast = !state.contrast;
      window.A11Y.save(state);
      applyRoot();
      renderChrome();
    } else if (act === 'calm') {
      state.calm = !state.calm;
      window.A11Y.save(state);
      applyRoot();
      window.FX.reveal();
      renderChrome();
    } else if (act === 'reset-a11y') {
      state.scale = 1;
      state.contrast = false;
      state.calm = false;
      window.A11Y.save(state);
      applyRoot();
      renderChrome();
    } else if (act === 'filter') {
      state.filter = el.dataset.f;
      renderRows();
    } else if (act === 'sktab') {
      state.skTab = Number(el.dataset.k);
      renderSkills();
    } else if (act === 'open') {
      openCase(Number(el.dataset.i));
    } else if (act === 'close') {
      closeCase();
    } else if (act === 'next') {
      location.hash = 'project-' + C.projects[(state.open + 1) % n].id;
    } else if (act === 'prev') {
      location.hash = 'project-' + C.projects[(state.open + n - 1) % n].id;
    } else if (act === 'copy') {
      const done = () => {
        const lb = document.getElementById('copy-label');
        if (!lb) return;
        lb.textContent = t().copied;
        setTimeout(() => { lb.textContent = t().copy; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(C.email).then(done, done);
      else done();
    }
  });

  state.open = idFromHash();
  renderAll();
  window.FX.progress();
  setInterval(window.FX.clock, 30000);
  window.FX.intro(() => {
    state.ready = true;
    app.classList.add('ready');
    window.FX.counters();
  });
})();
