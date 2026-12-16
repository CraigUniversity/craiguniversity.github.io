/**
 * Craig University — Modern Editorial Shell & Interactive Modules
 * Driven entirely by window.CRAIG (data.js).
 */
(function () {
  const C = window.CRAIG;
  if (!C) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const here = location.pathname.split("/").pop() || "index.html";
  const esc = (s) => String(s).replace(/[<>&"]/g, (m) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[m]));
  const money = (n) => "$" + Number(n).toLocaleString("en-US");

  const crestSVG = `<img class="crest" src="assets/crest.png" alt="" aria-hidden="true">`;

  /* --------------------------------------------------
   * 1. Top Sticky Header & Footer
   * -------------------------------------------------- */
  function renderShell() {
    const hdr = $("#site-header");
    const ftr = $("#site-footer");

    if (hdr) {
      hdr.innerHTML = `
        <div class="util-strip">
          <div class="util-inner">
            <div class="info-dropdown">
              <button type="button" class="info-btn" id="info-btn" aria-expanded="false" aria-controls="info-menu">Information For &#9662;</button>
              <div class="info-menu" id="info-menu" hidden>
                ${C.infoFor.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
              </div>
            </div>
            <div class="util-links">
              <a href="campus.html#map">Campus Map</a>
              <a href="campus.html#directory">Directory</a>
              <a href="legal.html">Legal</a>
            </div>
          </div>
        </div>
        <div class="nav-bar">
          <a class="brand" href="index.html">
            ${crestSVG}
            <span class="brand-text">${C.site.name}<small>Est. ${C.site.founded} · Chagrin Falls</small></span>
          </a>
          <nav class="main-nav" id="main-nav" aria-label="Primary">
            ${C.nav.map((n) => `<a href="${n.href}" class="${here === n.href ? "active" : ""}">${n.label}</a>`).join("")}
          </nav>
          <div class="nav-actions">
            <div class="search-wrap">
              <input type="search" id="site-search" placeholder="Search Craig..." aria-label="Search Craig University" aria-controls="site-search-results" aria-expanded="false">
              <div class="search-results" id="site-search-results" role="status" aria-live="polite" hidden></div>
            </div>
            <a class="btn btn-gold btn-sm" href="commonapp.html">Apply</a>
            <button type="button" class="mobile-btn" id="mobile-btn" aria-expanded="false" aria-controls="main-nav">Menu</button>
          </div>
        </div>`;
    }

    if (ftr) {
      ftr.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <h4>${C.site.name}</h4>
                <p style="margin:0">${C.site.addressLine1}<br>${C.site.addressLine2}<br>${C.site.phone}<br>${C.site.email}</p>
              </div>
              <div>
                <h4>University</h4>
                ${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
              </div>
              <div>
                <h4>Information For</h4>
                ${C.infoFor.slice(0, 5).map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
              </div>
              <div>
                <h4>Global Campuses</h4>
                <a href="about.html#campuses">Chagrin Falls, Ohio</a>
                <a href="palo-alto.html">Palo Alto, California</a>
                <a href="dubai.html">Dubai, UAE</a>
                <a href="news.html">Craig News</a>
                <a href="research.html">Research &amp; Labs</a>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; ${C.site.copyrightYear} ${C.site.name} · Chagrin Falls, Ohio.</span>
              <a href="legal.html">Legal &amp; Image Provenance</a>
            </div>
            <p class="footer-note">Craig University is a fictional parody institution. Please verify claims before treating them as news.</p>
          </div>
        </footer>`;
    }

    bindShellEvents();
  }

  function bindShellEvents() {
    const mobileBtn = $("#mobile-btn");
    const mainNav = $("#main-nav");
    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener("click", () => {
        const open = mainNav.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
    }

    const infoBtn = $("#info-btn");
    const infoMenu = $("#info-menu");
    if (infoBtn && infoMenu) {
      infoBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = infoMenu.hasAttribute("hidden");
        infoMenu.toggleAttribute("hidden", !isHidden);
        infoBtn.setAttribute("aria-expanded", String(isHidden));
      });
      document.addEventListener("click", () => infoMenu.setAttribute("hidden", ""));
    }

    const searchInput = $("#site-search");
    const searchResults = $("#site-search-results");
    if (searchInput && searchResults) {
      const idx = buildSearchIndex();
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (q.length < 2) {
          searchResults.setAttribute("hidden", "");
          searchInput.setAttribute("aria-expanded", "false");
          return;
        }
        const hits = idx.filter((i) => i.text.includes(q)).slice(0, 8);
        searchResults.innerHTML = hits.length
          ? hits.map((h) => `<a href="${h.href}"><small>${esc(h.kind)}</small>${esc(h.title)}</a>`).join("")
          : `<div style="padding:12px;font-size:13.5px;color:#52606d">No matches for “${esc(q)}”. Try “Bobology” or “mRNA”.</div>`;
        searchResults.removeAttribute("hidden");
        searchInput.setAttribute("aria-expanded", "true");
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-wrap")) searchResults.setAttribute("hidden", "");
      });
    }
  }

  function buildSearchIndex() {
    const items = [];
    C.colleges.forEach((col) => {
      items.push({ kind: "College", title: col.n, href: `programs.html#${col.id}`, text: (col.n + " " + col.desc).toLowerCase() });
      col.m.forEach((m) => items.push({ kind: "Major", title: `${m} (${col.n})`, href: `major.html?m=${encodeURIComponent(m)}`, text: (m + " " + (C.blurbs[m] || "")).toLowerCase() }));
    });
    C.stories.forEach((n) => items.push({ kind: "Story", title: n.title, href: `story.html?id=${encodeURIComponent(n.id)}`, text: (n.title + " " + n.summary).toLowerCase() }));
    C.mapLocations.forEach((loc) => items.push({ kind: "Campus Map", title: loc.name, href: "campus.html#map", text: (loc.name + " " + loc.desc).toLowerCase() }));
    C.directory.forEach((d) => items.push({ kind: "Directory", title: `${d.name} — ${d.title}`, href: "campus.html#directory", text: (d.name + " " + d.title + " " + d.dept).toLowerCase() }));
    return items;
  }

  /* --------------------------------------------------
   * 2. Homepage Editorial Modules
   * -------------------------------------------------- */
  function initHome() {
    const hero = $("#hero-full");
    if (hero && C.heroSlides.length) {
      let cur = 0;
      let timer = null;

      const drawHero = (i) => {
        cur = i;
        const s = C.heroSlides[i];
        hero.innerHTML = `
          <img class="hero-bg" src="${s.image}" alt="${esc(s.alt)}" width="1600" height="900">
          <div class="hero-scrim"></div>
          <div class="hero-content">
            <div>
              <div class="hero-kicker">${esc(s.kicker)}</div>
              <h1>${esc(s.title)}</h1>
              <p>${esc(s.summary)}</p>
              <a class="btn btn-gold" href="${s.href}">${esc(s.cta)}</a>
              <a class="btn btn-ghost" href="commonapp.html" style="margin-left:10px">Craig Common App</a>
            </div>
            <div class="hero-switcher" role="tablist" aria-label="Featured Stories">
              ${C.heroSlides.map((sl, si) => `<button type="button" class="hero-dot ${si === i ? "active" : ""}" data-slide="${si}">${esc(sl.label)}</button>`).join("")}
            </div>
          </div>`;
      };

      hero.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-slide]");
        if (!btn) return;
        clearInterval(timer);
        drawHero(Number(btn.dataset.slide));
      });

      drawHero(0);
      timer = setInterval(() => drawHero((cur + 1) % C.heroSlides.length), 7000);
    }

    const newsHost = $("#home-news");
    if (newsHost) {
      const homepageStories = [...C.stories].sort((a, b) => new Date(b.date) - new Date(a.date));
      newsHost.innerHTML = homepageStories.slice(0, 6).map((n) => `
        <article class="news-row">
          <small>${esc(n.date)} · ${esc(n.category)}</small>
          <h3><a href="story.html?id=${encodeURIComponent(n.id)}">${esc(n.title)}</a></h3>
          <p>${esc(n.summary)}</p>
        </article>`).join("");
    }

    const statsHost = $("#home-stats");
    if (statsHost) {
      const totalMajors = C.colleges.reduce((s, c) => s + c.m.length, 0);
      statsHost.innerHTML = C.stats.map((st) => `
        <div>
          <span class="stat-num">${st.dynamicMajors ? totalMajors : esc(st.value)}</span>
          <span class="stat-label">${esc(st.label)}</span>
        </div>`).join("");
    }

    const weekHost = $("#week-strip");
    if (weekHost) {
      weekHost.innerHTML = C.weekEvents.map((ev) => `
        <div class="week-cell">
          <div class="week-day">${esc(ev.day)} <small>${esc(ev.date || "")}</small></div>
          <a href="${ev.href}">${esc(ev.title)}</a>
          <small>${esc(ev.time)}</small>
        </div>`).join("");
    }
  }

  /* --------------------------------------------------
   * 3. Programs Catalog & Dedicated Major Page (major.html)
   * -------------------------------------------------- */
  function initPrograms() {
    const boboHost = $("#bobology-deep-dive");
    if (boboHost && C.bobologyDeepDive) {
      const b = C.bobologyDeepDive;
      boboHost.innerHTML = `
        <div class="eyebrow">${esc(b.subtitle)}</div>
        <h2 style="margin-top:0">${esc(b.title)}</h2>
        <p style="font-size:17.5px;max-width:780px">${esc(b.overview)}</p>
        <p><strong>Graduate Outcomes:</strong> ${esc(b.outcomes)}</p>
        <table>
          <thead><tr><th>Course</th><th>Title</th><th>Description</th></tr></thead>
          <tbody>
            ${b.curriculum.map((c) => `<tr><td><strong>${esc(c.code)}</strong></td><td>${esc(c.title)}</td><td>${esc(c.desc)}</td></tr>`).join("")}
          </tbody>
        </table>
        <p style="margin-top:16px"><a class="btn" href="major.html?m=Bobology">Open Full Bobology Major Page &rarr;</a></p>`;
    }

    const host = $("#progs");
    const qInput = $("#q");
    const colSel = $("#college-filter");
    if (host && qInput) {
      const params = new URLSearchParams(location.search);
      if (params.get("q")) qInput.value = params.get("q");

      if (colSel) {
        colSel.innerHTML = `<option value="">All Colleges &amp; Schools (${C.colleges.length})</option>` +
          C.colleges.map((c) => `<option value="${c.id}">${esc(c.n)}</option>`).join("");
      }

      const draw = () => {
        const term = qInput.value.trim().toLowerCase();
        const colId = colSel ? colSel.value : "";
        const html = C.colleges
          .filter((c) => !colId || c.id === colId)
          .map((c) => {
            const matches = c.m.filter((m) =>
              m.toLowerCase().includes(term) ||
              c.n.toLowerCase().includes(term) ||
              (C.blurbs[m] || "").toLowerCase().includes(term)
            );
            if (!matches.length) return "";
            return `
              <div class="college-block" id="${c.id}">
                <div class="eyebrow">Dean: ${esc(c.dean)}</div>
                <h3 style="margin:0 0 6px;font-size:26px">${esc(c.n)}</h3>
                <p style="margin:0;color:#52606d">${esc(c.desc)}</p>
                <div class="major-card-grid">
                  ${matches.map((m) => {
                    const p = C.profiles && C.profiles[m];
                    const summary = p ? p.tagline : (C.blurbs[m] || "An interdisciplinary Craig University program with a dedicated major page.");
                    const courseCount = p && p.courses ? p.courses.length : "";
                    return `<article class="major-card"><div class="eyebrow">${courseCount ? `${courseCount}-course core` : "Undergraduate major"}</div><h4>${esc(m)}</h4><p>${esc(summary)}</p><a class="text-link" href="major.html?m=${encodeURIComponent(m)}">View curriculum, outcomes &amp; faculty →</a></article>`;
                  }).join("")}
                </div>
                ${c.x && !term ? `<p style="margin:14px 0 0;font-size:13.5px;color:#52606d"><strong>Minors &amp; Tracks:</strong> ${c.x.map(esc).join(", ")}</p>` : ""}
              </div>`;
          }).join("");

        host.innerHTML = html || `<p>No programs match “${esc(term)}”. Try “Bobology” or “Wumbology.”</p>`;
      };

      qInput.addEventListener("input", draw);
      if (colSel) colSel.addEventListener("change", draw);
      draw();
    }

    const gradHost = $("#grad-list");
    if (gradHost) {
      gradHost.innerHTML = C.graduatePrograms.map((g) => `
        <div class="news-row">
          <small>${esc(g.school)}</small>
          <h3>${esc(g.title)}</h3>
          <p>${esc(g.format)}</p>
        </div>`).join("");
    }
  }

  function initMajorDetail() {
    const host = $("#major-page-host");
    if (!host) return;
    const requested = new URLSearchParams(location.search).get("m") || "Bobology";
    let foundCol = null;
    let majorName = requested;
    for (const col of C.colleges) {
      const hit = col.m.find((m) => m.toLowerCase() === requested.toLowerCase());
      if (hit) { foundCol = col; majorName = hit; break; }
    }

    if (!foundCol) {
      document.title = "Major not found | Craig University";
      host.innerHTML = `<section class="band"><div class="container narrow"><div class="eyebrow">Craig Academic Catalog</div><h1>Major not found</h1><p>We could not find “${esc(requested)}” in the current catalog. The registrar has been notified and is remaining calm.</p><p><a class="btn btn-gold" href="programs.html">Browse the major catalog</a></p></div></section>`;
      return;
    }

    document.title = `${majorName} | Craig University`;
    const prefix = majorName.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase() || "CRG";
    const blurb = C.blurbs[majorName] || `An accredited undergraduate degree program housed within the ${foundCol.n}.`;
    const profile = C.profiles && C.profiles[majorName];
    const isBob = majorName === "Bobology";
    const courses = profile ? profile.courses : (isBob ? C.bobologyDeepDive.curriculum : [
      { code: `${prefix} 101`, title: `Foundations of ${majorName}`, desc: `Core principles, vocabulary, and historical context of ${majorName} at Craig.` },
      { code: `${prefix} 215`, title: `Intermediate ${majorName} Methods`, desc: `Applied laboratory or seminar work examining contemporary case studies.` },
      { code: `${prefix} 340`, title: `AI & Modern ${majorName}`, desc: `Computational tools, ethics, and emerging 2026 research in ${majorName}.` },
      { code: `${prefix} 490`, title: `Senior Capstone in ${majorName}`, desc: `Independent research project presented to ${foundCol.dean} and department faculty.` }
    ]);

    const related = foundCol.m.filter((m) => m !== majorName).slice(0, 8);
    const profileDetails = profile ? `
      <div class="profile-details" aria-label="${esc(majorName)} profile">
        <div><span class="profile-label">Tagline</span><p>${esc(profile.tagline)}</p></div>
        <div><span class="profile-label">Signature experience</span><p>${esc(profile.experience)}</p>${profile.partners ? `<p><strong>Partners:</strong> ${profile.partners.map(esc).join(" · ")}</p>` : ""}</div>
        <div><span class="profile-label">Famous alumnus</span><p><strong>${esc(profile.alumnus)}</strong><br><q>${esc(profile.quote)}</q></p></div>
        <div><span class="profile-label">What graduates actually do</span><p>${esc(profile.outcomes)}</p></div>
        <div><span class="profile-label">Fun fact</span><p>${esc(profile.fact)}</p></div>
        <div><span class="profile-label">Faculty perspective</span><p>${esc(profile.faculty)}</p></div>
        <div><span class="profile-label">Prerequisites / gotchas</span><p>${esc(profile.gotcha)}</p></div>
      </div>` : "";
    host.innerHTML = `
      <section class="page-hero">
        <img class="page-hero-bg" src="assets/hero-student-library.jpg" alt="${esc(majorName)}">
        <div class="container">
          <div class="breadcrumb"><a href="programs.html">Academics</a> / <a href="programs.html#${foundCol.id}">${esc(foundCol.n)}</a> / ${esc(majorName)}</div>
          <h1>${esc(majorName)}</h1>
          <p>${esc(blurb)}</p>
        </div>
      </section>
      <section class="band">
        <div class="container">
          <div class="split" style="align-items:start">
            <div>
              <div class="eyebrow">Degree Overview · B.A. / B.S. (120 Credits)</div>
              <h2 style="margin-top:0">Curriculum &amp; Sample Sequence</h2>
              <p>${profile ? esc(profile.tagline) : (isBob ? esc(C.bobologyDeepDive.overview) : `Students majoring in ${esc(majorName)} complete 42 credits within the ${esc(foundCol.n)}, alongside Craig’s liberal arts core and a senior capstone.`)}</p>
              <table>
                <thead><tr><th>Course</th><th>Title</th><th>Focus</th></tr></thead>
                <tbody>
                  ${courses.map((c) => `<tr><td><strong>${esc(c.code)}</strong></td><td>${esc(c.title)}</td><td>${esc(c.desc)}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
            <div style="background:var(--cream);padding:26px;border:1px solid var(--line)">
              <div class="eyebrow">Department Details</div>
              <h3 style="margin-top:0;font-size:24px">${esc(foundCol.n)}</h3>
              <p style="margin:0 0 10px"><strong>Dean:</strong> ${esc(foundCol.dean)}</p>
              <p style="margin:0 0 16px"><strong>Campus Availability:</strong> Chagrin Falls, Palo Alto &amp; Dubai</p>
              <p style="margin:0 0 20px">${profile ? `<strong>What graduates actually do:</strong> ${esc(profile.outcomes)}` : (isBob ? esc(C.bobologyDeepDive.outcomes) : `Graduates enter consulting, research, media, and specialized industry roles worldwide.`)}</p>
              <a class="btn btn-gold" href="commonapp.html?major=${encodeURIComponent(majorName)}" style="width:100%;text-align:center">Apply as a ${esc(majorName)} Major</a>
            </div>
          </div>
        </div>
      </section>
      ${profileDetails ? `<section class="band band-cream"><div class="container"><div class="section-head"><h2>${esc(majorName)} at a glance</h2><span class="eyebrow">Profile dossier</span></div>${profileDetails}</div></section>` : ""}
      <section class="band band-cream">
        <div class="container">
          <div class="section-head">
            <h2>More in ${esc(foundCol.n)}</h2>
            <a href="programs.html#${foundCol.id}">All Majors &rarr;</a>
          </div>
          <ul class="majors-list">
            ${related.map((m) => `<li><a class="major-btn" style="text-decoration:none" href="major.html?m=${encodeURIComponent(m)}">${esc(m)}<span>Program Page &rarr;</span></a></li>`).join("")}
          </ul>
        </div>
      </section>`;
  }

  /* --------------------------------------------------
   * 4. Dedicated News Story Page (story.html)
   * -------------------------------------------------- */
  function initStoryDetail() {
    const host = $("#story-page-host");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    const story = C.stories.find((s) => s.id === id);
    if (!story) {
      document.title = "Story not found | Craig University";
      host.innerHTML = `<section class="band"><div class="container narrow"><div class="eyebrow">Craig News</div><h1>Story not found</h1><p>This story has either moved or was never approved by the copy desk.</p><p><a class="btn btn-gold" href="news.html">Browse Craig News</a></p></div></section>`;
      return;
    }
    const others = C.stories.filter((s) => s.id !== story.id).sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
    document.title = `${story.title} | Craig University`;

    host.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb"><a href="index.html">Home</a> / Craig News / ${esc(story.category)}</div>
          <div class="eyebrow" style="color:#d9b45a">${esc(story.date)} · ${esc(story.category)}</div>
          <h1 style="max-width:860px">${esc(story.title)}</h1>
        </div>
      </section>
      <section class="band">
        <div class="container">
          <div class="article-wrap">
            <img class="article-hero-img" src="${story.image}" alt="${esc(story.imageAlt || story.title)}" width="1600" height="900" loading="lazy">
            ${story.body.map((p) => `<p>${esc(p)}</p>`).join("")}
            <p style="margin-top:28px"><a class="btn" href="${story.relatedHref}">${esc(story.relatedLabel)} &rarr;</a></p>
          </div>
        </div>
      </section>
      <section class="band band-cream">
        <div class="container">
          <div class="section-head"><h2>More Craig Stories</h2><a href="index.html">Back to Home &rarr;</a></div>
          ${others.map((o) => `
            <article class="news-row">
              <small>${esc(o.date)} · ${esc(o.category)}</small>
              <h3><a href="story.html?id=${encodeURIComponent(o.id)}">${esc(o.title)}</a></h3>
              <p>${esc(o.summary)}</p>
            </article>`).join("")}
        </div>
      </section>`;
  }

  function initNewsArchive() {
    const host = $("#news-list");
    const select = $("#news-category");
    if (!host) return;
    const categories = [...new Set(C.stories.map((s) => s.category))].sort();
    if (select) select.innerHTML += categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    const draw = () => {
      const cat = select ? select.value : "";
      const stories = [...C.stories].sort((a, b) => new Date(b.date) - new Date(a.date)).filter((s) => !cat || s.category === cat);
      host.innerHTML = stories.map((s) => `<article class="news-row"><small>${esc(s.date)} · ${esc(s.category)}</small><h2><a href="story.html?id=${encodeURIComponent(s.id)}">${esc(s.title)}</a></h2><p>${esc(s.summary)}</p></article>`).join("") || `<p>No stories in this category.</p>`;
    };
    if (select) select.addEventListener("change", draw);
    draw();
  }

  /* --------------------------------------------------
   * 5. Interactive Chagrin Falls Campus Map & Directory
   * -------------------------------------------------- */
  function initCampusMap() {
    const stage = $("#photo-map-stage");
    const pinsHost = $("#map-pins-layer");
    const panel = $("#map-detail");
    const chips = $("#map-chips");
    const filters = $("#map-filters");
    if (!stage || !pinsHost || !panel || !C.mapLocations) return;

    const cats = ["All", ...new Set(C.mapLocations.map((l) => l.category))];
    if (filters) {
      filters.innerHTML = cats.map((c, idx) =>
        `<button type="button" class="map-chip ${idx === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
      ).join("");
      filters.addEventListener("click", (e) => {
        const b = e.target.closest("[data-cat]");
        if (!b) return;
        const cat = b.dataset.cat;
        $$("[data-cat]", filters).forEach((x) => x.classList.toggle("active", x.dataset.cat === cat));
        $$(".photo-pin", pinsHost).forEach((p) => {
          const loc = C.mapLocations.find((l) => l.id === p.dataset.loc);
          p.classList.toggle("dimmed", cat !== "All" && loc.category !== cat);
        });
      });
    }

    const selectLoc = (id) => {
      const loc = C.mapLocations.find((l) => l.id === id) || C.mapLocations[0];
      $$(".photo-pin", pinsHost).forEach((p) => p.classList.toggle("active", p.dataset.loc === loc.id));
      $$(".map-chip", chips).forEach((c) => c.classList.toggle("active", c.dataset.loc === loc.id));
      panel.innerHTML = `
        <img class="map-detail-img" src="${loc.image}" alt="${esc(loc.imageAlt || loc.name)}" width="1600" height="900" loading="lazy">
        <div class="map-detail-copy"><div class="eyebrow">${esc(loc.category)} · Location #${loc.num}</div>
        <h3 style="margin:0 0 8px;font-size:26px">${esc(loc.name)}</h3>
        <p style="margin:0 0 12px">${esc(loc.desc)}</p>
        <p style="margin:0;font-size:13.5px;color:#52606d"><strong>Hours:</strong> ${esc(loc.hours)}</p></div>`;
    };

    if (chips) {
      chips.innerHTML = C.mapLocations.map((l) =>
        `<button type="button" class="map-chip" data-loc="${l.id}">${l.num}. ${esc(l.name)}</button>`
      ).join("");
      chips.addEventListener("click", (e) => {
        const b = e.target.closest("[data-loc]");
        if (b) selectLoc(b.dataset.loc);
      });
    }

    pinsHost.innerHTML = C.mapLocations.map((l) => `
      <button type="button" class="photo-pin ${l.py < 32 ? "pin-north" : l.py > 70 ? "pin-south" : ""}" data-loc="${l.id}" style="left:${l.px}%;top:${l.py}%" aria-label="${esc(l.name)}">
        ${l.num}
        <span class="photo-pin-label">${esc(l.name)}</span>
      </button>`).join("");

    pinsHost.addEventListener("click", (e) => {
      const pin = e.target.closest("[data-loc]");
      if (pin) selectLoc(pin.dataset.loc);
    });

    selectLoc(C.mapLocations[0].id);
  }

  /* --------------------------------------------------
   * 6. Tuition Table, Net Price Calculator & Common App
   * -------------------------------------------------- */
  function initAdmissionsAndCommonApp() {
    const tuitionBody = $("#tuition-body");
    if (tuitionBody) {
      const billedTotal = C.tuition.items.reduce((s, i) => s + i.amount, 0);
      const comprehensive = billedTotal + C.tuition.healthInsurance + C.tuition.personalEstimate;
      tuitionBody.innerHTML = C.tuition.items.map((i) => `<tr><td>${esc(i.label)}</td><td>${money(i.amount)}</td></tr>`).join("") +
        `<tr class="total-row"><td>Total Billed University Costs (${C.tuition.academicYear})</td><td>${money(billedTotal)}</td></tr>
         <tr><td>Required Health Insurance (waivable with family plan)</td><td>${money(C.tuition.healthInsurance)}</td></tr>
         <tr><td>Estimated Comprehensive Cost (incl. personal &amp; travel)</td><td>${money(comprehensive)}</td></tr>`;
    }

    const calcOut = $("#calc-out");
    const calcBoxes = $$("[data-calc]");
    if (calcOut && calcBoxes.length) {
      const baseBilled = C.tuition.items.reduce((s, i) => s + i.amount, 0);
      const updateCalc = () => {
        let total = baseBilled;
        calcBoxes.forEach((b) => { if (b.checked) total += Number(b.dataset.calc); });
        calcOut.textContent = money(Math.max(0, total));
      };
      calcBoxes.forEach((b) => b.addEventListener("change", updateCalc));
      updateCalc();
    }

    const caForm = $("#commonapp-form");
    const majorSel = $("#ca-major");
    if (caForm && majorSel) {
      majorSel.innerHTML = C.colleges.map((c) =>
        `<optgroup label="${esc(c.n)}">${c.m.map((m) => `<option>${esc(m)}</option>`).join("")}</optgroup>`
      ).join("");

      const preMajor = new URLSearchParams(location.search).get("major");
      if (preMajor) majorSel.value = preMajor;

      const tabs = $$(".ca-tab");
      const panels = $$(".ca-panel");
      const goStep = (step) => {
        tabs.forEach((t) => t.classList.toggle("active", t.dataset.step === step));
        panels.forEach((p) => { p.hidden = p.dataset.step !== step; });
      };
      tabs.forEach((t) => t.addEventListener("click", () => goStep(t.dataset.step)));
      $$("[data-next]").forEach((b) => b.addEventListener("click", () => goStep(b.dataset.next)));

      caForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = ($("#ca-name").value || "Prospective Student").trim();
        const campus = $("#ca-campus").value;
        const essay = ($("#ca-essay").value || "I am deeply committed to Craig.").trim();
        const dorms = ["Old Main Attic", "Pegasus Hall", "South Lawn Tent #4", "Founders Loft"];
        const dorm = dorms[name.length % dorms.length];
        const letter = $("#letter");
        letter.hidden = false;
        letter.innerHTML = `
          <div class="eyebrow">Craig Common Application · Decision Letter</div>
          <h2 style="margin-top:0">Congratulations, ${esc(name)}.</h2>
          <p>On behalf of the Admission Committee, you are admitted to the <strong>Class of 2031</strong> at the <strong>${esc(campus)}</strong> campus as a <strong>${esc(majorSel.value)}</strong> major.</p>
          <p><strong>Assigned Residence Hall:</strong> ${dorm}<br>
             <strong>Student ID:</strong> CU-1874-${Math.floor(1000 + (name.length * 137) % 8999)}</p>
          <p>Our committee was especially moved by your essay excerpt: <em>“${esc(essay.slice(0, 140))}”</em></p>
          <p>Tuition (${money(C.tuition.items.reduce((sum, item) => sum + item.amount, 0))}) is due Friday. Your copy of <em>The Pegasus Book</em> will be waiting at Old Main.</p>
          <p style="font-size:12.5px;color:#52606d;margin-bottom:0">Note: Nothing entered in this form was saved or transmitted.</p>`;
        letter.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  /* --------------------------------------------------
   * 7. About & Directory Modules
   * -------------------------------------------------- */
  function initAboutAndDirectory() {
    const campHost = $("#campuses-list");
    if (campHost) {
      campHost.innerHTML = C.campuses.map((cp) => `
        <div class="news-row">
          <small>${esc(cp.location)} · ${esc(cp.size)}</small>
          <h3>${esc(cp.name)}</h3>
          <p>${esc(cp.desc)}</p>
        </div>`).join("");
    }

    const rankHost = $("#rankings-list");
    if (rankHost) {
      rankHost.innerHTML = C.rankings.map((r) => `
        <tr>
          <td><strong class="serif" style="font-size:24px;color:#102a43">${esc(r.rank)}</strong></td>
          <td><strong>${esc(r.source)}</strong></td>
          <td>${esc(r.detail)}</td>
        </tr>`).join("");
    }

    const tradHost = $("#traditions-list");
    if (tradHost) {
      tradHost.innerHTML = C.traditions.map((t) => `
        <div class="news-row">
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.desc)}</p>
        </div>`).join("");
    }

    const dirHost = $("#directory-body");
    const dirFilter = $("#dir-q");
    if (dirHost) {
      const drawDir = () => {
        const q = dirFilter ? dirFilter.value.trim().toLowerCase() : "";
        const rows = C.directory.filter((d) => (d.name + " " + d.title + " " + d.dept).toLowerCase().includes(q));
        dirHost.innerHTML = rows.length
          ? rows.map((d) => `<tr><td><strong>${esc(d.name)}</strong></td><td>${esc(d.title)}</td><td>${esc(d.dept)}</td><td>${esc(d.office)} (${esc(d.ext)})</td></tr>`).join("")
          : `<tr><td colspan="4">No directory matches found.</td></tr>`;
      };
      if (dirFilter) dirFilter.addEventListener("input", drawDir);
      drawDir();
    }
  }

  /* --------------------------------------------------
   * 8. Supporting editorial pages
   * -------------------------------------------------- */
  function initEditorialPages() {
    const page = location.pathname.split("/").pop() || "index.html";
    const host = document.querySelector("main > .band .container");
    if (!host || page === "index.html" || page === "campus.html") return;
    const card = (title, body, href = "", image = "") => `<article class="info-card">${image ? `<img src="${image}" alt="" loading="lazy">` : ""}<div><h3>${title}</h3><p>${body}</p>${href ? `<a class="text-link" href="${href}">Explore the detail →</a>` : ""}</div></article>`;
    const pages = {
      "alumni.html": `<div class="eyebrow">Beyond the brick</div><h2>Craig stays with you</h2><p class="lead">Alumni return as mentors, donors, guest lecturers, and the person who knows exactly which stairwell still smells like wet lab.</p><div class="stats-strip compact-stats"><div><strong>120,000</strong><span>living alumni</span></div><div><strong>48</strong><span>regional chapters</span></div><div><strong>2031</strong><span>next class we fund</span></div></div><div class="editorial-grid">${card("Mentor a Craig student","Give a student a practical conversation about internships, research, or the first confusing week after graduation.","mailto:alumni@craiguniversity.example","assets/hero-student-library.jpg")}${card("Fund improbable work","Support scholarships, the mRNA wet lab, or the Pegasus Workshop through Advancement.","admissions.html#calculator","assets/lab-mrna.jpg")}</div>`,
      "athletics.html": `<div class="eyebrow">Division III · 17 varsity sports</div><h2>Athletics with a front porch</h2><p class="lead">The Pegasi compete seriously, welcome loudly, and keep the fieldhouse at a walkable scale.</p><div id="week-strip" class="week-strip"></div><div class="editorial-grid">${card("Pegasus Field","Find the turf, fieldhouse, and Salamander Probability Track on the campus map.","campus.html#map","assets/athletics-field.jpg")}${card("Game-day traditions","Waffle socials, the west-sideline brass band, and a mascot who is always accounted for.","student-life.html","assets/hero-pegasus.jpg")}</div>`,
      "dubai.html": `<div class="editorial-feature"><img src="assets/news-dubai-pavilion.jpg" alt="Passive-cooled brick pavilion at Craig Dubai"><div><div class="eyebrow">Global campus · Gulf research</div><h2>Architecture that earns its shade</h2><p>Craig Dubai connects Ohio masonry traditions with Gulf climate research. Students test passive cooling, porous brick, and the practical question of where to put a chair at 2 p.m.</p><a class="btn btn-gold" href="story.html?id=dubai-solar-pavilion">Read the pavilion story</a></div></div><div class="editorial-grid">${card("Study away","A summer term built around field methods, climate, and cross-cultural engineering.","commonapp.html?major=Architecture%20and%20Allied%20Craigs")}${card("Connect the campuses","Compare Craig Dubai with Palo Alto and Chagrin Falls.","about.html#campuses")}</div>`,
      "events.html": `<div class="eyebrow">Calendar · Chagrin Falls and beyond</div><h2>Put a date on the calendar</h2><p class="lead">Lectures, demonstrations, studio reviews, and one officially permitted outdoor scream. Select an event to follow its link.</p><div id="week-strip" class="week-strip"></div><div class="callout"><strong>Need a place?</strong> Use the <a href="campus.html#map">campus map</a> to see where every event happens and what is open after dark.</div>`,
      "faculty.html": `<div class="eyebrow">People behind the footnotes</div><h2>Meet the people who make Craig work</h2><p class="lead">Search the full directory for a dean, lab lead, office, or the person who can explain why the shuttle stopped for a squirrel.</p><div class="faculty-grid">${C.directory.slice(0,5).map(d=>`<article class="info-card"><div class="eyebrow">${esc(d.dept)}</div><h3>${esc(d.name)}</h3><p><strong>${esc(d.title)}</strong><br>${esc(d.office)} · ${esc(d.ext)}</p></article>`).join("")}</div><p><a class="btn btn-gold" href="campus.html#directory">Search the full directory</a></p>`,
      "media.html": `<div class="eyebrow">For reporters, editors, and curious readers</div><h2>A concise Craig fact sheet</h2><p class="lead">Craig University is a fictional parody institution in Chagrin Falls, Ohio. The details below are intentionally invented and should not be presented as real-world reporting.</p><div class="editorial-grid">${card("Approved short description","Craig University is a 145-acre fictional university known for Bobology, practical research, and an unusually well-documented campus map.")}${card("Press contact","University Communications · press@craiguniversity.example","mailto:press@craiguniversity.example")}${card("Useful references","Browse the latest campus stories, faculty directory, and global campus pages.","news.html")}</div>`,
      "palo-alto.html": `<div class="editorial-feature"><img src="assets/news-palo-alto-demo.jpg" alt="Students presenting at a Palo Alto Venture Lab demo day"><div><div class="eyebrow">Craig Palo Alto · Venture Lab</div><h2>Build something. Then explain it plainly.</h2><p>The Palo Alto cohort turns prototypes into short demos, honest receipts, and occasionally butter knives. The studio rewards useful work over impressive vocabulary.</p><a class="btn btn-gold" href="story.html?id=wumboscale-palo-alto">Read the WumboScale story</a></div></div><div class="editorial-grid">${card("Craigtrepreneurship","A major for students who want a studio, a critique, and a deadline.","major.html?m=Craigtrepreneurship")}${card("Demo-day method","One slide, one prototype, one clear sentence about what broke.","news.html")}</div>`,
      "parents.html": `<div class="eyebrow">A practical starting point</div><h2>Support without needing a campus map tattoo</h2><p class="lead">These are the pages families use most during the first year.</p><div class="editorial-grid">${card("Tuition & aid","See billed costs, the net-price-style estimate, and scholarship guidance.","admissions.html#calculator","assets/hero-global-campus.jpg")}${card("Where things are","Use the interactive map for Old Main, residence areas, labs, and the fieldhouse.","campus.html#map","assets/hero-main-quad.jpg")}${card("Student life","Learn the traditions, support offices, and the official Tuesday Screaming policy.","student-life.html","assets/pegasus-book.jpg")}</div>`,
      "research.html": `<div class="eyebrow">Undergraduate research · Craig Hall and beyond</div><h2>Research that can survive a hallway conversation</h2><p class="lead">Craig’s labs pair serious questions with equipment labels that are unusually honest.</p><div class="editorial-grid">${card("mRNA Stabilization","Biocraigistry students study room-temperature delivery and publish the methods, not just the headline.","story.html?id=mrna-stabilizer","assets/lab-mrna.jpg")}${card("Pegasus-1 autonomy","Craigineering students test an autonomous campus shuttle in Robotics Bay B.","story.html?id=pegasus-1-autonomous-shuttle","assets/hero-pegasus-1.jpg")}${card("Field station","Cuyahoga sensor teams pair freshwater monitoring with student-built instruments.","news.html","assets/news-water-lab-2026-12.jpg")}</div>`,
      "student-life.html": `<div class="eyebrow">The ordinary and the gloriously specific</div><h2>Find your people, your table, and your quiet corner</h2><p class="lead">Student life at Craig is built from repeatable rituals: a library seat, a plaza route, a club meeting, and at least one story about the shuttle.</p><div id="traditions-list"></div><div class="editorial-grid">${card("Study and gather","Founders Library is open until 2 a.m.; Pegasus Plaza is open whenever the weather permits.","campus.html#map","assets/hero-student-library.jpg")}${card("Join a tradition","Read the Pegasus Book and learn which customs are affectionate, official, or both.","campus.html#traditions","assets/pegasus-book.jpg")}</div>`,
      "visit.html": `<div class="eyebrow">Chagrin Falls, Ohio · 1874 Pegasus Way</div><h2>Plan a visit that feels like a day on campus</h2><p class="lead">Start at Old Main, walk west to Founders Library, then let the map decide whether you have time for Robotics Bay B.</p><div class="editorial-feature"><img src="assets/hero-main-quad.jpg" alt="Old Main clocktower from Pegasus Plaza"><div><h3>Suggested first visit</h3><ol><li>Check in at Old Main Welcome Center.</li><li>Walk through Pegasus Plaza and rub the statue’s left wing.</li><li>Tour one academic space and one place students actually relax.</li><li>Ask about the next Pegasus-1 demonstration.</li></ol><a class="btn btn-gold" href="campus.html#map">Open the campus map</a></div></div><div class="callout"><strong>Admission Welcome Center:</strong> Old Main 101 · admissions@craiguniversity.example · (440) 555-1874</div>`
    };
    if (pages[page]) host.innerHTML = pages[page];
  }

  renderShell();
  initHome();
  initPrograms();
  initMajorDetail();
  initStoryDetail();
  initNewsArchive();
  initCampusMap();
  initAdmissionsAndCommonApp();
  initAboutAndDirectory();
  initEditorialPages();
})();
