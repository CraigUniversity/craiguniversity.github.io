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

  const crestSVG = `<svg class="crest" viewBox="0 0 48 56" aria-hidden="true">
    <path d="M4 4h40v28c0 12-10 19-20 22C14 51 4 44 4 32z" fill="#102a43" stroke="#b88c28" stroke-width="3"/>
    <path d="M12 30c4-12 12-16 24-14-6 2-8 5-9 8 4-2 7-2 9-1-5 1-8 4-9 8-5 0-10 1-15-1z" fill="#b88c28"/>
  </svg>`;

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
                <a href="about.html#campuses">Palo Alto, California</a>
                <a href="about.html#campuses">Dubai, UAE</a>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; ${C.site.copyrightYear} ${C.site.name} · Chagrin Falls, Ohio.</span>
              <a href="legal.html">Legal &amp; Image Provenance</a>
            </div>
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
          <img class="hero-bg" src="${s.image}" alt="${esc(s.alt)}">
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
      newsHost.innerHTML = C.stories.slice(0, 6).map((n) => `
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
          <div class="week-day">${esc(ev.day)}</div>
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
                <ul class="majors-list">
                  ${matches.map((m) => `<li><a class="major-btn" style="text-decoration:none" href="major.html?m=${encodeURIComponent(m)}">${esc(m)}<span>Program Page &rarr;</span></a></li>`).join("")}
                </ul>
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
    let foundCol = C.colleges[0];
    let majorName = foundCol.m[0];
    for (const col of C.colleges) {
      const hit = col.m.find((m) => m.toLowerCase() === requested.toLowerCase());
      if (hit) { foundCol = col; majorName = hit; break; }
    }

    document.title = `${majorName} | Craig University`;
    const prefix = majorName.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase() || "CRG";
    const blurb = C.blurbs[majorName] || `An accredited undergraduate degree program housed within the ${foundCol.n}.`;
    const isBob = majorName === "Bobology";
    const courses = isBob ? C.bobologyDeepDive.curriculum : [
      { code: `${prefix} 101`, title: `Foundations of ${majorName}`, desc: `Core principles, vocabulary, and historical context of ${majorName} at Craig.` },
      { code: `${prefix} 215`, title: `Intermediate ${majorName} Methods`, desc: `Applied laboratory or seminar work examining contemporary case studies.` },
      { code: `${prefix} 340`, title: `AI & Modern ${majorName}`, desc: `Computational tools, ethics, and emerging 2026 research in ${majorName}.` },
      { code: `${prefix} 490`, title: `Senior Capstone in ${majorName}`, desc: `Independent research project presented to ${foundCol.dean} and department faculty.` }
    ];

    const related = foundCol.m.filter((m) => m !== majorName).slice(0, 8);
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
              <p>${isBob ? esc(C.bobologyDeepDive.overview) : `Students majoring in ${esc(majorName)} complete 42 credits within the ${esc(foundCol.n)}, alongside Craig’s liberal arts core and a senior capstone.`}</p>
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
              <p style="margin:0 0 20px">${isBob ? esc(C.bobologyDeepDive.outcomes) : `Graduates enter consulting, research, media, and specialized industry roles worldwide.`}</p>
              <a class="btn btn-gold" href="commonapp.html?major=${encodeURIComponent(majorName)}" style="width:100%;text-align:center">Apply as a ${esc(majorName)} Major</a>
            </div>
          </div>
        </div>
      </section>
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
    const story = C.stories.find((s) => s.id === id) || C.stories[0];
    const others = C.stories.filter((s) => s.id !== story.id);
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
            <img class="article-hero-img" src="${story.image}" alt="${esc(story.imageAlt || story.title)}">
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
        <img class="map-detail-img" src="${loc.image}" alt="${esc(loc.name)}">
        <div class="eyebrow">${esc(loc.category)} · Building #${loc.num}</div>
        <h3 style="margin:0 0 8px;font-size:26px">${esc(loc.name)}</h3>
        <p style="margin:0 0 12px">${esc(loc.desc)}</p>
        <p style="margin:0;font-size:13.5px;color:#52606d"><strong>Hours:</strong> ${esc(loc.hours)}</p>`;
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
      <button type="button" class="photo-pin" data-loc="${l.id}" style="left:${l.px}%;top:${l.py}%" aria-label="${esc(l.name)}">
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
      tuitionBody.innerHTML = C.tuition.items.map((i) => `<tr><td>${esc(i.label)}</td><td>${money(i.amount)}</td></tr>`).join("") +
        `<tr class="total-row"><td>Total Billed University Costs (${C.tuition.academicYear})</td><td>${money(billedTotal)}</td></tr>
         <tr><td>Required Health Insurance (waivable with family plan)</td><td>${money(C.tuition.healthInsurance)}</td></tr>
         <tr><td>Estimated Comprehensive Cost (incl. personal &amp; travel)</td><td>${esc(C.tuition.comprehensiveRange)}</td></tr>`;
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
          <p>Tuition ($54,496) is due Friday. Your copy of <em>The Pegasus Book</em> will be waiting at Old Main.</p>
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

  renderShell();
  initHome();
  initPrograms();
  initMajorDetail();
  initStoryDetail();
  initCampusMap();
  initAdmissionsAndCommonApp();
  initAboutAndDirectory();
})();
