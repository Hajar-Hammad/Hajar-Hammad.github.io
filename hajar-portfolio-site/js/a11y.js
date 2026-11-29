(function () {
  const KEY = 'a11y';

  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { scale: v.scale || 1, contrast: !!v.contrast, calm: !!v.calm };
    } catch (e) {
      return { scale: 1, contrast: false, calm: false };
    }
  }

  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify({ scale: s.scale, contrast: s.contrast, calm: s.calm })); } catch (e) {}
  }

  function apply(s) {
    const html = document.documentElement;
    html.dataset.contrast = s.contrast ? '1' : '0';
    html.dataset.calm = s.calm ? '1' : '0';
    document.body.style.zoom = String(s.scale);
  }

  window.A11Y = { load, save, apply };
})();
