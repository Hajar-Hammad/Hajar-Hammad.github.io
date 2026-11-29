(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const words = (text, base) => text.split(' ').map((w, i) => `<span class="w"><span style="--d:${(base + i * 0.08).toFixed(2)}s">${esc(w)}</span></span>`).join(' ');

  const logo = (size, fill) => `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="8" width="10" height="48" rx="5" fill="${fill || 'currentColor'}"></rect><rect x="44" y="8" width="10" height="48" rx="5" fill="${fill || 'currentColor'}"></rect><rect x="25" y="25" width="14" height="14" rx="2" transform="rotate(45 32 32)" fill="var(--ac)"></rect></svg>`;
  const outline = (size, cls, stroke, sw) => `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="${stroke}" stroke-width="${sw}"><rect x="10" y="8" width="10" height="48" rx="5"></rect><rect x="44" y="8" width="10" height="48" rx="5"></rect><rect x="25" y="25" width="14" height="14" rx="2" transform="rotate(45 32 32)"></rect><circle cx="32" cy="32" r="30"></circle></g></svg>`;
  const diamond = (s, fill) => `<svg width="${s}" height="${s}" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1" transform="rotate(45 7 7)" fill="${fill || 'var(--ac)'}"></rect></svg>`;
  const ico = {
    a11y: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="4.5" r="1.8"></circle><path d="M5 8.5l7 1.5 7-1.5M12 10v5m0 0l-3 6m3-6l3 6"></path></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg>',
    ext: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg>',
    info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16h.01"></path></svg>'
  };
  const navIds = ['about', 'projects', 'skills', 'journey', 'achievements', 'contact'];
  const navOrder = [1, 0, 2, 3, 4, 5];

  function intro() {
    return `<div class="intro" id="intro" aria-hidden="true">
<div class="half r"></div><div class="half l"></div>
<div class="center">
<svg width="120" height="120" viewBox="0 0 64 64"><rect class="b1" x="10" y="8" width="10" height="48" rx="5" fill="#F3EEE6"></rect><rect class="b2" x="44" y="8" width="10" height="48" rx="5" fill="#F3EEE6"></rect><g class="dm"><rect x="25" y="25" width="14" height="14" rx="2" transform="rotate(45 32 32)" fill="#D6B98C"></rect></g></svg>
<div class="phrase">${words('فكرةٌ تُرى.. وأثرٌ يُحَس', 1.15)}</div>
<div class="name">HAJAR ALSHAMMRI</div>
</div>
<button class="skip-intro" type="button" data-action="skip-intro">تخطي ←</button>
</div>`;
  }

  function header(t, s) {
    const links = navOrder.map((i) => `<a href="#${navIds[i]}">${esc(t.nav[i])}</a>`).join('');
    const mlinks = navOrder.map((i) => `<a href="#${navIds[i]}" data-action="close-menu">${esc(t.nav[i])}<span>${t.arr}</span></a>`).join('');
    return `<header class="site-header">
<div class="bar">
<a href="#top" class="brand" aria-label="${esc(t.home)}">${logo(34)}<span class="brand-text hide-sm"><span class="brand-name">${esc(t.shortName)}</span><span class="brand-sub">COMPUTER ENGINEER</span></span></a>
<nav class="nav" aria-label="${esc(t.navLabel)}">${links}</nav>
<div class="actions">
<button class="icon-btn" type="button" data-action="a11y" aria-label="${esc(t.a11y)}" aria-expanded="${s.a11yOpen}">${ico.a11y}</button>
<button class="icon-btn" type="button" data-action="theme" aria-label="${esc(t.theme)}">${s.theme === 'dark' ? ico.sun : ico.moon}</button>
<button class="lang-btn" type="button" data-action="lang" aria-label="${esc(t.langLabel)}">${esc(t.langBtn)}</button>
<button class="icon-btn menu-btn" type="button" data-action="menu" aria-label="${esc(t.menu)}" aria-expanded="${s.menuOpen}">${ico.menu}</button>
</div>
</div>
${s.menuOpen ? `<nav class="mobile-nav" aria-label="${esc(t.navLabel)}">${mlinks}</nav>` : ''}
</header>`;
  }

  function a11yPanel(t, s) {
    if (!s.a11yOpen) return '';
    const sizes = [[1, 'A'], [1.15, 'A+'], [1.3, 'A++']].map(([v, l]) => `<button class="size" type="button" data-action="size" data-v="${v}" aria-pressed="${s.scale === v}">${l}</button>`).join('');
    return `<div class="a11y-panel" role="dialog" aria-label="${esc(t.a11y)}">
<div class="hd"><b>${esc(t.a11y)}</b><button class="icon-btn" type="button" data-action="a11y" aria-label="${esc(t.close)}" style="color:var(--tx)">✕</button></div>
<div style="display:flex;flex-direction:column;gap:10px"><span class="muted" style="font-size:14px">${esc(t.textSize)}</span><div class="sizes">${sizes}</div></div>
<button class="opt" type="button" data-action="contrast" aria-pressed="${s.contrast}"><span>${esc(t.contrast)}</span><span>${s.contrast ? esc(t.on) : esc(t.off)}</span></button>
<button class="opt" type="button" data-action="calm" aria-pressed="${s.calm}"><span>${esc(t.calm)}</span><span>${s.calm ? esc(t.on) : esc(t.off)}</span></button>
<button class="reset" type="button" data-action="reset-a11y">${esc(t.reset)}</button>
</div>`;
  }

  function hero(C, L, t) {
    const now = C.now[L].map((c) => `<div class="now-card"><div class="head"><h3>${esc(c.title)}</h3><span class="badge">${esc(c.status)}</span></div><p>${esc(c.desc)}</p></div>`).join('');
    const stats = C.stats.map((v, i) => `<div class="stat"><b><span class="cnt" data-to="${v}" data-from="${i === 3 ? 2000 : 0}">${i === 3 ? 2000 : 0}</span><span>${C.statsPlus[i]}</span></b><small>${esc(t.stats[i])}</small></div>`).join('');
    return `<section id="top" class="hero">
<div class="wrap hero-in">
<div class="hero-grid">
<div class="hero-main">
<div style="display:flex;flex-direction:column;gap:8px">
<span class="hello fade-in" style="--d:.15s">${esc(t.hello)}</span>
<h1 class="disp">${words(t.name, 0.2)}</h1>
<span class="hero-sub fade-in" style="--d:.15s">HAJAR ALSHAMMRI — COMPUTER SCIENCE &amp; ENGINEERING</span>
</div>
<p class="tagline">${words(t.tagline, 0.55)}</p>
<p class="intro-p fade-in" style="--d:.9s">${esc(t.intro)}</p>
<div class="cta-row fade-in" style="--d:.9s">
<a href="#projects" class="btn btn-primary">${esc(t.work)} ${t.arr}</a>
<a href="#contact" class="btn btn-ghost">${esc(t.contactMe)}</a>
</div>
</div>
<aside class="now fade-in" style="--d:.9s" aria-labelledby="now-h">
${outline(420, 'now-mark', 'var(--ac)', '.25')}
<div class="now-top"><svg class="logo-anim" width="58" height="58" viewBox="0 0 64 64" aria-hidden="true"><rect class="b1" x="10" y="8" width="10" height="48" rx="5" fill="var(--tx)"></rect><rect class="b2" x="44" y="8" width="10" height="48" rx="5" fill="var(--tx)"></rect><g class="dm"><rect x="25" y="25" width="14" height="14" rx="2" transform="rotate(45 32 32)" fill="var(--ac)"></rect></g></svg><span class="clock">KSA — <span id="clock"></span></span></div>
<div class="now-title"><span class="dot"></span><h2 id="now-h">${esc(t.nowTitle)}</h2></div>
${now}
</aside>
</div>
<div class="stats fade-in" style="--d:.9s">${stats}</div>
</div>
</section>
<div class="marquee" aria-hidden="true"><div class="marquee-track">${C.marquee.concat(C.marquee).map((m) => `<span>${esc(m)}${diamond(14)}</span>`).join('')}</div></div>`;
  }

  function about(t) {
    const sdc = t.sdc.map((c) => `<div class="card sdc-card"><span class="sq">SDC</span><span><b>${esc(t.sdcName)}</b><small>${esc(c)}</small></span></div>`).join('');
    return `<section id="about" class="wrap section about" aria-labelledby="about-h">
<div class="about-side" data-rv><span class="label">(01) — ABOUT</span><h2 id="about-h" class="disp">${esc(t.aboutTitle)}</h2></div>
<div class="about-main">
<p class="about-lead" data-rv>${esc(t.about1a)}<em>${esc(t.about1b)}</em>${esc(t.about1c)}</p>
<p class="about-p" data-rv>${esc(t.about2)}</p>
<div class="sdc-row" data-rv>${sdc}</div>
</div>
</section>`;
  }

  function projectRows(C, L, t, s) {
    const list = C.projects.map((p, i) => ({ p, i })).filter(({ p }) => s.filter === 'all' || p.group === s.filter);
    return list.map(({ p, i }) => {
      const c = p[L];
      return `<button class="row" type="button" data-action="open" data-i="${i}" aria-label="${esc(t.readCase)}: ${esc(c.title)}">
<span class="n">${pad(i + 1)}</span>
<span class="info"><span class="kind">${esc(c.kind)}</span><span class="nm">${esc(c.title)}</span></span>
<span class="techs">${p.tech.slice(0, 3).map((x) => `<span class="tech">${esc(x)}</span>`).join('')}</span>
<img class="thumb" src="${p.img}" alt="" loading="lazy">
<span class="more" aria-hidden="true"><span class="more-t">${esc(t.readMore)}</span> ${t.arr}</span>
</button>`;
    }).join('');
  }

  function projects(C, L, t, s) {
    const count = (g) => g === 'all' ? C.projects.length : C.projects.filter((p) => p.group === g).length;
    const filters = [['all', t.fAll], ['pro', t.fPro], ['acad', t.fAcad]].map(([id, label]) => `<button class="chip" type="button" data-action="filter" data-f="${id}" aria-pressed="${s.filter === id}">${esc(label)}<span class="count">${count(id)}</span></button>`).join('');
    return `<section id="projects" class="section projects-sec" aria-labelledby="projects-h">
<div class="wrap">
<div class="section-head" data-rv><div class="titles"><span class="label">(02) — SELECTED WORK</span><h2 id="projects-h" class="disp">${esc(t.projectsTitle)}</h2></div><p>${esc(t.projectsSub)}</p></div>
<div class="filters" role="group" aria-label="${esc(t.filterLabel)}" data-rv>${filters}</div>
<div id="rows">${projectRows(C, L, t, s)}</div>
</div>
</section>`;
  }

  function skillRows(C, L, s) {
    return C.skillGroups[s.skTab].map((gi, i) => {
      const g = C.skills[L][gi];
      return `<div class="skill-row"><span class="n">${pad(i + 1)}</span><h3>${esc(g[0])}</h3><ul>${g[1].map((x) => `<li class="tag">${esc(x)}</li>`).join('')}</ul></div>`;
    }).join('');
  }

  function skills(C, L, t, s) {
    const tabs = t.skTabs.map((label, i) => `<button class="chip" type="button" role="tab" data-action="sktab" data-k="${i}" aria-selected="${s.skTab === i}">${esc(label)}</button>`).join('');
    return `<section id="skills" class="wrap section pt0" aria-labelledby="skills-h">
<div class="section-head" data-rv><div class="titles"><span class="label">(03) — SKILLS</span><h2 id="skills-h" class="disp">${esc(t.skillsTitle)}</h2></div><p>${esc(t.skillsSub)}</p></div>
<div class="tabs" role="tablist" aria-label="${esc(t.skillsTitle)}" data-rv>${tabs}</div>
<div class="skills-panel" role="tabpanel" id="skill-rows">${skillRows(C, L, s)}</div>
</section>`;
  }

  function journey(C, L, t) {
    const years = C.journey[L].map((y) => `<div class="year" data-rv><span class="pill">${esc(y.year)}</span><span class="big" aria-hidden="true">${esc(y.year)}</span></div>` + y.items.map((j) => `<div class="step" data-rv><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2" transform="rotate(45 12 12)" fill="var(--bg)" stroke="var(--ac)" stroke-width="2.5"></rect></svg><div class="when">${esc(j.when)}</div><h3>${esc(j.title)}</h3><div class="org">${esc(j.org)}</div>${j.desc ? `<p>${esc(j.desc)}</p>` : ''}</div>`).join('')).join('');
    return `<section id="journey" class="wrap section journey pt0" aria-labelledby="journey-h">
<div class="journey-side" data-rv><span class="label">(04) — JOURNEY</span><h2 id="journey-h" class="disp">${esc(t.journeyTitle)}</h2><p>${esc(t.journeySub)}</p></div>
<div class="timeline"><div class="track"></div><div class="fill" data-line></div>${years}</div>
</section>`;
  }

  function achievements(C, L, t) {
    const cards = C.achievements[L].map((a) => `<div class="card ach" data-rv><div class="top"><span class="sq">${esc(a.icon)}</span><span class="yr">${esc(a.year)}</span></div><h3>${esc(a.title)}</h3><span class="org">${esc(a.org)}</span><p>${esc(a.desc)}</p></div>`).join('');
    return `<section id="achievements" class="wrap section pt0" aria-labelledby="ach-h">
<div class="section-head" data-rv><div class="titles"><span class="label">(05) — ACHIEVEMENTS</span><h2 id="ach-h" class="disp">${esc(t.achTitle)}</h2></div></div>
<div class="ach-grid">
<div class="card ach-hero" data-rv>${outline(420, 'mk', 'var(--ac)', '.3')}<div class="rank"><b>${esc(t.achRank)}</b><small>${esc(t.achRankL)}</small></div><div class="txt"><span class="meta">${esc(t.ach1meta)}</span><h3>${esc(t.ach1title)}</h3><p>${esc(t.ach1desc)}</p></div></div>
${cards}
</div>
</section>`;
  }

  function certs(C, L, t) {
    const list = C.certs[L].map((c) => { const [name, by] = c.split(' — '); return { name, by: by || t.trainingCourse }; });
    const card = (c) => `<div class="card cert"><small>${esc(c.by)}</small><b>${esc(c.name)}</b></div>`;
    const a = list.slice(0, 7), b = list.slice(7);
    return `<section id="certs" class="section pt0" aria-labelledby="certs-h">
<div class="wrap section-head" data-rv><div class="titles"><span class="label">(06) — CERTIFICATES</span><h2 id="certs-h" class="disp">${esc(t.certsTitle)}</h2></div><span style="font-family:'Readex Pro',sans-serif;font-weight:200;font-size:64px;color:var(--ac);line-height:1">${list.length}</span></div>
<div class="certs-rows"><div><div class="certs-track">${a.concat(a).map(card).join('')}</div></div><div><div class="certs-track rev">${b.concat(b).map(card).join('')}</div></div></div>
</section>`;
  }

  function contact(C, t, s) {
    const cards = C.contacts.map((c, i) => `<a href="${c.href}" class="contact-card" target="${c.href.startsWith('http') ? '_blank' : '_self'}" rel="noopener"><span class="top"><span class="ic">${esc(c.icon)}</span><span class="ext">${ico.ext}</span></span><span style="display:flex;flex-direction:column;gap:6px;margin-top:auto"><span class="lb">${esc(t.contacts[i])}</span><span class="vl">${esc(c.value)}</span></span></a>`).join('');
    return `<section id="contact" class="contact" aria-labelledby="contact-h">
${outline(900, 'contact-mark', '#D6B98C', '.12')}
<div class="contact-in">
<div class="contact-head" data-rv>
<div class="titles"><span class="label" style="color:#D6B98C">(07) — LET'S TALK</span><h2 id="contact-h" class="disp">${esc(t.cta1)}<br><span>${esc(t.cta2)}</span></h2><p>${esc(t.ctaP)}</p></div>
<div class="contact-cta"><a href="${C.mailUrl}" target="_blank" rel="noopener" class="btn btn-gold">${esc(t.mailMe)} ${t.arr}</a><button class="copy-btn" type="button" data-action="copy"><span class="ltr">${esc(C.email)}</span><span aria-live="polite" id="copy-label">${esc(t.copy)}</span></button></div>
</div>
<div class="contact-grid" data-rv>${cards}</div>
<div class="footer"><span>${logo(20, '#F3EEE6')}${esc(t.rights)}</span><span style="font-family:'Readex Pro',sans-serif">فكرةٌ تُرى.. وأثرٌ يُحَس</span><a href="#top" class="ul">${esc(t.toTop)} ↑</a></div>
</div>
</section>`;
  }

  function caseStudy(C, L, t, i) {
    const p = C.projects[i];
    const c = p[L];
    const n = C.projects[(i + 1) % C.projects.length];
    return `<div class="case" id="case" role="dialog" aria-modal="true" aria-label="${esc(c.title)}" tabindex="-1">
<div class="case-bar"><div class="in">
<button class="back-btn" type="button" data-action="close">${esc(t.back)}</button>
<span class="pg">CASE STUDY — ${pad(i + 1)} / ${pad(C.projects.length)}</span>
<div class="nav2"><button class="round" type="button" data-action="prev" aria-label="${esc(t.prev)}">${t.arrPrev}</button><button class="round" type="button" data-action="next" aria-label="${esc(t.next)}">${t.arr}</button></div>
</div></div>
<article class="case-body">
<header class="case-head"><span class="kind">${esc(c.kind)}</span><h1 class="disp">${esc(c.title)}</h1><p>${esc(c.desc)}</p><div class="techs">${p.tech.map((x) => `<span>${esc(x)}</span>`).join('')}</div></header>
<figure><img src="${p.img}" alt="${esc(t.cover)} ${esc(c.title)}">${p.ai ? `<figcaption>${ico.info}${esc(t.aiNote)}</figcaption>` : ''}</figure>
<div class="cs-grid">
<div class="cs-box"><span class="cs-num">01</span><h2>${esc(t.csChallenge)}</h2><p>${esc(c.ch)}</p></div>
<div class="cs-box"><span class="cs-num">02</span><h2>${esc(t.csApproach)}</h2><p>${esc(c.ap)}</p></div>
</div>
<div class="cs-sol"><div class="t"><span class="cs-num">03</span><h2>${esc(t.csSolution)}</h2></div><ul>${c.features.map((f) => `<li>${diamond(14)}<span>${esc(f)}</span></li>`).join('')}</ul></div>
<div class="cs-out">${outline(360, 'mk', '#D6B98C', '.3')}<span class="cs-num">04</span><h2>${esc(t.csOutcome)}</h2><p>${esc(c.out)}</p></div>
<div class="cs-role"><span>${esc(t.csRole)}</span><p>${esc(c.role)}</p></div>
<button class="card next" type="button" data-action="next"><img src="${n.img}" alt=""><span class="t"><small>${esc(t.nextProject)}</small><b>${esc(n[L].title)}</b></span><span class="go" aria-hidden="true">${t.arr}</span></button>
</article>
</div>`;
  }

  function page(C, L, t, s) {
    return `<a href="#main" class="skip">${esc(t.skip)}</a>
<div class="progress" id="progress" aria-hidden="true"></div>
<div id="chrome">${header(t, s)}${a11yPanel(t, s)}</div>
<main id="main">
${hero(C, L, t)}
${about(t)}
${projects(C, L, t, s)}
<div class="spacer"></div>
${skills(C, L, t, s)}
${journey(C, L, t)}
${achievements(C, L, t)}
${certs(C, L, t)}
${contact(C, t, s)}
</main>`;
  }

  window.TPL = { page, intro, header, a11yPanel, projectRows, skillRows, caseStudy, esc };
})();
