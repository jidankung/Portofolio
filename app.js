(() => {
  const D = window.VEXOO_DATA;
  const app = document.getElementById("app");
  const navBrand = document.getElementById("nav-brand");
  const navClock = document.getElementById("nav-clock");
  const footer = document.getElementById("site-footer");
  const footerInner = document.getElementById("footer-inner");
  const themeToggle = document.getElementById("theme-toggle");

  // Verbatim waving hand SVG from Portrait hover state
  const WAVE_SVG = `<svg class="wave-hand" viewBox="0 0 110 110" aria-hidden="true"><g transform="translate(0 0.151)"><path d="M 0 109.547 L 0 0 L 110 0 L 110 109.547 Z" fill="transparent"/><g transform="translate(0 0.128)"><path d="M 14.854 27.706 C 17.726 25.707 22.056 26.09 24.635 28.211 L 21.677 23.93 C 19.297 20.549 20.149 16.891 23.547 14.518 C 26.945 12.153 36.573 18.51 36.573 18.51 C 34.171 15.096 34.621 10.769 38.049 8.374 C 41.477 5.988 46.207 6.813 48.609 10.233 L 80.448 55.026 L 76.39 94.204 L 42.525 81.905 L 12.987 38.289 C 10.564 34.854 11.401 30.116 14.854 27.706 Z" fill="rgb(228,140,21)"/><path d="M 8.239 52.625 C 8.239 52.625 4.78 47.604 9.825 44.162 C 14.863 40.721 18.319 45.739 18.319 45.739 L 34.364 69.042 C 34.917 68.123 35.522 67.216 36.197 66.321 L 13.928 33.984 C 13.928 33.984 10.473 28.966 15.514 25.524 C 20.553 22.083 24.009 27.1 24.009 27.1 L 44.955 57.521 C 45.734 56.888 46.531 56.252 47.353 55.628 L 23.071 20.357 C 23.071 20.357 19.615 15.339 24.657 11.898 C 29.695 8.456 33.151 13.474 33.151 13.474 L 57.433 48.739 C 58.326 48.194 59.209 47.723 60.095 47.224 L 37.398 14.262 C 37.398 14.262 33.942 9.244 38.981 5.803 C 44.02 2.361 47.475 7.379 47.475 7.379 L 71.474 42.233 L 75.122 47.534 C 60.003 57.862 58.564 77.291 67.202 89.838 C 68.928 92.348 71.449 90.629 71.449 90.629 C 61.082 75.569 64.247 58.647 79.369 48.322 L 74.911 26.102 C 74.911 26.102 73.246 20.248 79.122 18.586 C 85.001 16.928 86.669 22.783 86.669 22.783 L 91.818 38.01 C 93.859 44.047 96.031 50.063 98.907 55.753 C 107.025 71.82 102.176 91.788 86.868 102.247 C 70.169 113.649 47.341 109.41 35.889 92.783 Z" fill="rgb(252,194,27)"/><path d="M 36.669 97.374 C 24.446 97.374 12.096 85.075 12.096 72.903 C 12.096 71.22 10.858 69.86 9.168 69.86 C 7.479 69.86 5.985 71.22 5.985 72.903 C 5.985 91.161 18.335 103.46 36.669 103.46 C 38.358 103.46 39.724 101.972 39.724 100.29 C 39.724 98.607 38.358 97.374 36.669 97.374 Z" fill="rgb(89,89,106)"/><path d="M 21.389 103.334 C 12.222 103.334 6.111 97.247 6.111 88.119 C 6.111 86.436 4.745 85.076 3.056 85.076 C 1.366 85.076 0 86.436 0 88.119 C 0 100.29 9.167 109.42 21.389 109.42 C 23.079 109.42 24.444 108.059 24.444 106.377 C 24.444 104.694 23.079 103.334 21.389 103.334 Z M 73.333 5.958 C 71.647 5.958 70.278 7.321 70.278 9.001 C 70.278 10.681 71.647 12.044 73.333 12.044 C 85.556 12.044 97.778 22.966 97.778 36.388 C 97.778 38.068 99.147 39.431 100.833 39.431 C 102.52 39.431 103.889 38.068 103.889 36.388 C 103.889 19.609 91.667 5.958 73.333 5.958 Z" fill="rgb(89,89,106)"/><path d="M 88.609 0 C 86.923 0 85.554 1.235 85.554 2.915 C 85.554 4.595 86.923 6.086 88.609 6.086 C 97.776 6.086 103.759 12.857 103.759 21.173 C 103.759 22.853 105.253 24.216 106.943 24.216 C 108.633 24.216 109.87 22.853 109.87 21.173 C 109.87 9.497 100.832 0 88.609 0 Z" fill="rgb(89,89,106)"/></g></g></svg>`;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const roll = (text) =>
    `<span class="roll-text"><span>${esc(text)}</span><span aria-hidden="true">${esc(text)}</span></span>`;

  const arrowIcon = (cls = "") =>
    `<svg class="${cls}" aria-hidden="true"><use href="#icon-arrow"></use></svg>`;

  const imgSlot = (src, alt, label, ratio, cls = "") =>
    src
      ? `<div class="img-slot has-img ${cls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" /></div>`
      : `<div class="img-slot ${cls}" role="img" aria-label="${esc(alt)}"><span class="img-slot-meta"><span>${esc(label)}</span><small>${esc(ratio)}</small></span></div>`;

  const wordSpans = (text) =>
    text
      .split(/\s+/)
      .map((w) => `<span class="reveal-word">${esc(w)}</span>`)
      .join(" ");

  const tickerMarkup = () => {
    const chunk = `<span>${esc(D.site.ticker)}</span>`;
    return `<div class="capabilities-ticker" aria-hidden="true"><div class="capabilities-track">${chunk.repeat(6)}</div></div>`;
  };

  // Theme
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    try { localStorage.setItem("vexoo-theme", theme); } catch {}
  };

  let initialTheme = "light";
  try {
    const saved = localStorage.getItem("vexoo-theme");
    if (saved === "dark" || saved === "light") initialTheme = saved;
  } catch {}
  applyTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  // Live city & clock from browser timezone (no external IP lookup)
  const updateClock = () => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const city = tz.split("/").pop().replace(/_/g, " ");
    const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).format(new Date());
    navClock.textContent = `${city} • ${time}`;
  };
  updateClock();
  setInterval(updateClock, 15000);

  // Shared footer
  const renderFooter = () => {
    const { email, phone, socials } = D.site;
    const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`;
    footerInner.innerHTML = `
      <div class="footer-email footer-item">
        <span class="meta-label">Email</span>
        <a class="footer-link has-roll" href="mailto:${esc(email)}">${roll(email)}</a>
      </div>
      <div class="footer-grid">
        <div class="footer-item">
          <span class="meta-label">Phone</span>
          <a class="footer-link has-roll" href="${esc(phoneHref)}">${roll(phone)}</a>
        </div>
        ${socials
          .map(
            (s) => `
          <div class="footer-item">
            <span class="meta-label">${esc(s.label)}</span>
            <a class="footer-link has-roll" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${roll(s.handle)}</a>
          </div>`
          )
          .join("")}
      </div>
    `;
  };
  renderFooter();

  const bentoCover = (src, imgClass) => `
    ${src ? `<img class="bento-cover-img ${imgClass}" src="${esc(src)}" alt="" aria-hidden="true" loading="lazy" />` : ""}
    <span class="bento-cover-veil" aria-hidden="true"></span>
    <span class="bento-cover-scrim" aria-hidden="true"></span>
  `;

  // Views
  const renderHome = () => {
    const stackItems = [...D.stack, ...D.stack, ...D.stack, ...D.stack]
      .map(
        (s) =>
          `<li class="stack-chip" title="${esc(s.name)}"><img src="${esc(s.src)}" alt="${esc(s.name)}" loading="lazy" /></li>`
      )
      .join("");

    app.innerHTML = `
      <section class="home-shell">
        <div class="home-stage">
          <div class="home-backdrop">
            <h1 class="home-h1" id="home-h1">${esc(D.site.name)}</h1>
          </div>
          <div class="bento-grid">
            <a class="glass-card bento-tile bento-about has-roll" href="#/about" data-title="About" id="bento-about">
              ${bentoCover(D.images.aboutCover, "bento-about-img")}
              <span class="bento-label">${roll("About")}</span>
              ${arrowIcon("bento-arrow")}
            </a>
            <a class="glass-card bento-tile bento-portfolio has-roll" href="#/portfolio" data-title="Portfolio" id="bento-portfolio">
              ${bentoCover(D.images.portfolioCover, "bento-portfolio-img")}
              <span class="bento-label">${roll("Portfolio")}</span>
              ${arrowIcon("bento-arrow")}
            </a>
            <a class="glass-card bento-tile bento-contact has-roll" href="#/contact" data-title="Contact">
              <span class="bento-label">${roll("Contact")}</span>
              ${arrowIcon("bento-arrow")}
            </a>
            <div class="bento-portrait" data-title="Hey" data-wave="1">
              ${imgSlot(D.images.homePortrait, "Portrait placeholder", "Portrait", "1:1 • 340×338", "bento-portrait-slot")}
            </div>
            <div class="bento-right-stack">
              <div class="glass-card bento-stack" data-title="Stack" aria-label="Tools stack">
                <div class="stack-marquee">
                  <ul class="stack-track">${stackItems}</ul>
                </div>
              </div>
              <a class="glass-card bento-resume has-roll" href="${esc(D.site.resumeUrl)}" target="_blank" rel="noopener noreferrer" data-title="Resume">
                <span class="bento-label">${roll("Resume")}</span>
                ${arrowIcon("bento-arrow")}
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    // Ensure portrait placeholder stretches to full bento tile
    const pSlot = app.querySelector(".bento-portrait-slot");
    if (pSlot) pSlot.style.height = "100%";

    const h1 = document.getElementById("home-h1");
    const setTitle = (label, withWave = false) => {
      const html = withWave ? `${esc(label)} ${WAVE_SVG}` : esc(label);
      if (h1.dataset.current === label) return;
      h1.dataset.current = label;
      h1.classList.remove("is-swapping");
      void h1.offsetWidth;
      h1.innerHTML = html;
      h1.classList.add("is-swapping");
    };
    h1.dataset.current = D.site.name;

    app.querySelectorAll("[data-title]").forEach((el) => {
      const label = el.dataset.title;
      const withWave = el.dataset.wave === "1";
      el.addEventListener("mouseenter", () => setTitle(label, withWave));
      el.addEventListener("focus", () => setTitle(label, withWave));
      el.addEventListener("mouseleave", () => setTitle(D.site.name, false));
      el.addEventListener("blur", () => setTitle(D.site.name, false));
    });

    const revealCards = [
      document.getElementById("bento-about"),
      document.getElementById("bento-portfolio")
    ].filter(Boolean);

    revealCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".bento-label, .bento-arrow")) return;
        if (!card.classList.contains("is-revealed")) {
          e.preventDefault();
          revealCards.forEach((other) => {
            if (other !== card) other.classList.remove("is-revealed");
          });
          card.classList.add("is-revealed");
        }
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && card.classList.contains("is-revealed")) {
          card.classList.remove("is-revealed");
        }
      });
    });
  };

  document.addEventListener("click", (e) => {
    ["bento-about", "bento-portfolio"].forEach((id) => {
      const card = document.getElementById(id);
      if (card && !card.contains(e.target)) {
        card.classList.remove("is-revealed");
      }
    });
  });

  const renderAbout = () => {
    const testimonialsHtml =
      Array.isArray(D.testimonials) && D.testimonials.length
        ? `<section class="testimonials" aria-label="Testimonials">
          ${D.testimonials
            .map(
              (t) => `
            <article class="testimonial-card">
              <p class="quote-mark" aria-hidden="true">❛❛</p>
              <p class="quote-text">${esc(t.quote)}</p>
              <p class="quote-author">${esc(t.name)}<span>${esc(t.company)}</span></p>
            </article>`
            )
            .join("")}
        </section>`
        : "";

    app.innerHTML = `
      <div class="subpage about-page">
        <section class="about-hero">
          <div class="about-intro">
            <h1 class="sub-h1">About</h1>
            <p class="about-bio" data-reveal-words>${wordSpans(D.aboutBio)}</p>
          </div>
          ${imgSlot(D.images.aboutPortrait, "Portrait of Fazzar Zidane", "About Portrait", "4:5 • 626×785", "about-portrait")}
        </section>

        ${testimonialsHtml}

        <section class="experience" aria-label="Experience">
          ${D.experience
            .map(
              (e) => `
            <article class="exp-row" data-exp-row>
              <div class="exp-year">${esc(e.year)}</div>
              <div class="exp-role-wrap">
                <span>${esc(e.role)}</span>
                <span>${esc(e.company)}</span>
              </div>
              <p class="exp-desc">${esc(e.desc)}</p>
            </article>`
            )
            .join("")}
        </section>

        ${tickerMarkup()}
      </div>
    `;
  };

  const projectCard = (p, ratio) => `
    <a class="glass-card project-card" href="#/portfolio/${esc(p.slug)}">
      ${imgSlot(p.cover, `${p.title} cover`, `${p.title} — Cover`, ratio, "project-media")}
      <div class="project-meta">
        <span class="project-title">${esc(p.title)}</span>
        <span class="project-cat">${esc(p.category)}</span>
      </div>
    </a>
  `;

  const renderPortfolio = () => {
    const [p1, p2, p3, p4, p5] = D.projects;
    app.innerHTML = `
      <div class="subpage portfolio-page">
        <h2 class="sub-h2 portfolio-heading">Explore selected works across graphic design, visual media, and live production.</h2>
        <div class="project-grid">
          <div class="project-row-2">
            ${projectCard(p1, "648×520")}
            ${projectCard(p2, "648×520")}
          </div>
          <div class="project-row-1">
            ${projectCard(p3, "1344×720")}
          </div>
          <div class="project-row-2">
            ${projectCard(p4, "648×520")}
            ${projectCard(p5, "648×520")}
          </div>
        </div>
      </div>
    `;
  };

  const detailImage = (src, title, index, isPair = false) => {
    const ratio = isPair ? "0.795:1 • 676×850" : "1.62:1 • 1376×849";
    const slotCls = isPair ? "detail-slot detail-slot--pair" : "detail-slot";
    const inner = src
      ? `<img class="detail-media-inner" data-parallax src="${esc(src)}" alt="${esc(title)} image ${index}" loading="lazy" />`
      : `<span class="img-slot-meta detail-media-inner" data-parallax><span>${esc(title)} — Image ${index}</span><small>${ratio}</small></span>`;
    return `<div class="img-slot ${src ? "has-img" : ""} ${slotCls}">${inner}</div>`;
  };

  const renderDetail = (slug) => {
    const idx = D.projects.findIndex((p) => p.slug === slug);
    const p = D.projects[idx >= 0 ? idx : 0];
    const prev = idx > 0 ? D.projects[idx - 1] : null;
    const next = idx >= 0 && idx < D.projects.length - 1 ? D.projects[idx + 1] : null;
    const g = Array.isArray(p.gallery) ? p.gallery : [];
    const subcats = Array.isArray(p.subcategories) ? p.subcategories : [];
    const subtitle = p.detailSubtitle || p.category;

    const subcatsHtml = subcats.length
      ? `<section class="subcat-section" aria-label="${esc(p.title)} categories">
          <div class="subcat-grid">
            ${subcats
              .map(
                (s) => `
              <a class="glass-card subcat-card has-roll" href="#/portfolio/${esc(p.slug)}/${esc(s.slug)}">
                ${
                  s.cover
                    ? `<img class="subcat-media" src="${esc(s.cover)}" alt="${esc(s.title)} photography cover" loading="lazy" />`
                    : `<span class="img-slot-meta subcat-placeholder"><span>${esc(s.title)}</span><small>5:4</small></span>`
                }
                <span class="subcat-scrim" aria-hidden="true"></span>
                <div class="subcat-meta">
                  <span class="subcat-title">${roll(s.title)}</span>
                  ${arrowIcon("bento-arrow")}
                </div>
              </a>`
              )
              .join("")}
          </div>
        </section>`
      : "";

    const introHtml = p.intro
      ? `<section class="detail-intro">
          <p class="detail-intro-copy">${esc(p.intro)}</p>
          <div class="detail-facts">
            <div class="detail-fact"><span class="detail-fact-label">Client:</span><span>${esc(p.client || "")}</span></div>
            <div class="detail-fact"><span class="detail-fact-label">Role:</span><span>${esc(p.role || "")}</span></div>
            <div class="detail-fact"><span class="detail-fact-label">Year:</span><span>${esc(p.year || "")}</span></div>
          </div>
        </section>`
      : "";

    const narrativeHtml =
      p.challenge || p.objective || p.results
        ? `<section class="detail-narrative">
          ${p.challenge ? `<div class="narrative-block"><h3>Challenge</h3><p>${esc(p.challenge)}</p></div>` : ""}
          ${p.objective ? `<div class="narrative-block"><h3>Objective</h3><p>${esc(p.objective)}</p></div>` : ""}
          ${p.results ? `<div class="narrative-block"><h3>Results</h3><p>${esc(p.results)}</p></div>` : ""}
        </section>`
        : "";

    app.innerHTML = `
      <div class="subpage detail-page">
        <section class="detail-hero">
          <div class="detail-title-wrap">
            <h2 class="sub-h2">${esc(p.title)}</h2>
            <p class="detail-category">${esc(subtitle)}</p>
          </div>
          ${g.length > 0 ? detailImage(g[0], p.title, 1) : ""}
        </section>

        ${subcatsHtml}
        ${introHtml}
        ${g.length >= 3 ? `<section class="detail-images">${detailImage(g[1], p.title, 2)}${detailImage(g[2], p.title, 3)}</section>` : ""}
        ${!subcats.length ? tickerMarkup() : ""}
        ${narrativeHtml}
        ${
          g.length >= 7
            ? `<section class="detail-images">
          ${detailImage(g[3], p.title, 4)}
          ${detailImage(g[4], p.title, 5)}
          <div class="detail-row-2">
            ${detailImage(g[5], p.title, 6, true)}
            ${detailImage(g[6], p.title, 7, true)}
          </div>
        </section>`
            : ""
        }

        <nav class="detail-nav" aria-label="Project pagination">
          ${prev ? `<a class="detail-nav-link" href="#/portfolio/${esc(prev.slug)}">Prev</a>` : ""}
          ${next ? `<a class="detail-nav-link" href="#/portfolio/${esc(next.slug)}">Next</a>` : ""}
        </nav>
      </div>
    `;
    return p;
  };

  const renderSubcategory = (parentSlug, subSlug) => {
    const parent = D.projects.find((p) => p.slug === parentSlug);
    const subcats = parent && Array.isArray(parent.subcategories) ? parent.subcategories : [];
    const idx = subcats.findIndex((s) => s.slug === subSlug);
    if (!parent || idx < 0) return null;

    const sub = subcats[idx];
    const prev = idx > 0 ? subcats[idx - 1] : null;
    const next = idx < subcats.length - 1 ? subcats[idx + 1] : null;
    const photos = Array.isArray(sub.photos) ? sub.photos : [];

    const bodyHtml = photos.length
      ? `<section class="subcat-gallery" aria-label="${esc(sub.title)} gallery">
          ${photos
            .map((item, i) => {
              const src = typeof item === "string" ? item : item.src;
              const alt = typeof item === "string" ? `${sub.title} photo ${i + 1}` : item.alt || `${sub.title} photo ${i + 1}`;
              return `<div class="glass-card subcat-photo-card"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" /></div>`;
            })
            .join("")}
        </section>`
      : `<section class="subcat-empty-wrap">
          <div class="glass-card subcat-empty">
            <p>Gallery coming soon.</p>
          </div>
        </section>`;

    app.innerHTML = `
      <div class="subpage detail-page">
        <section class="detail-hero">
          <div class="detail-title-wrap">
            <h2 class="sub-h2">${esc(sub.title)}</h2>
            <p class="detail-category">${esc(parent.title)}</p>
          </div>
        </section>

        ${bodyHtml}

        <nav class="detail-nav" aria-label="${esc(parent.title)} category pagination">
          ${prev ? `<a class="detail-nav-link" href="#/portfolio/${esc(parent.slug)}/${esc(prev.slug)}">Prev</a>` : ""}
          ${next ? `<a class="detail-nav-link" href="#/portfolio/${esc(parent.slug)}/${esc(next.slug)}">Next</a>` : ""}
        </nav>
      </div>
    `;

    return { parent, sub };
  };

  const renderContact = () => {
    const phoneHref = `tel:${D.site.phone.replace(/[^+\d]/g, "")}`;
    app.innerHTML = `
      <div class="subpage contact-page">
        <h2 class="sub-h2 contact-heading" data-reveal-words>${wordSpans(
          "If you prefer not to fill out forms, feel free to email me directly and let's talk about the next big thing!"
        )}</h2>

        <div class="contact-body">
          <div class="contact-info">
            <div class="contact-info-item">
              <span class="meta-label">Phone</span>
              <a class="footer-link has-roll" href="${esc(phoneHref)}">${roll(D.site.phone)}</a>
            </div>
            <div class="contact-info-item">
              <span class="meta-label">Email</span>
              <a class="footer-link has-roll" href="mailto:${esc(D.site.email)}">${roll(D.site.email)}</a>
            </div>
          </div>

          <div class="glass-card contact-form-card">
            <form class="contact-form" id="contact-form">
              <label class="field-group">
                <span class="field-label">Full name</span>
                <input class="field-input" type="text" name="name" required placeholder="ex. John Smith" />
              </label>

              <label class="field-group">
                <span class="field-label">Email</span>
                <input class="field-input" type="email" name="email" required placeholder="hello@website.com" />
              </label>

              <div class="option-columns">
                <div class="field-group">
                  <span class="field-label">What's Your Project About?</span>
                  <div class="option-list">
                    ${D.contactOptions.services
                      .map(
                        (s) => `
                      <label class="option-item">
                        <input type="checkbox" name="service" value="${esc(s)}" />
                        <span>${esc(s)}</span>
                      </label>`
                      )
                      .join("")}
                  </div>
                </div>

                <div class="field-group">
                  <span class="field-label">Project Budget</span>
                  <div class="option-list">
                    ${D.contactOptions.budgets
                      .map(
                        (b) => `
                      <label class="option-item">
                        <input type="radio" name="budget" value="${esc(b)}" />
                        <span>${esc(b)}</span>
                      </label>`
                      )
                      .join("")}
                  </div>
                </div>
              </div>

              <label class="field-group">
                <span class="field-label">Share More Details</span>
                <textarea class="field-textarea" name="details" placeholder="About your project..."></textarea>
              </label>

              <button class="submit-btn" type="submit">Submit</button>

              <div class="availability">
                <span class="availability-dot" aria-hidden="true"></span>
                <span>${esc(D.site.availability)}</span>
              </div>

              <p class="form-status" id="form-status" hidden></p>
            </form>
          </div>
        </div>
      </div>
    `;

    // shortcut: client-only form submission, wire to a form backend (e.g. Formspree or API route) before going live
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const fd = new FormData(form);
      const services = fd.getAll("service").join(", ") || "General inquiry";
      const budget = fd.get("budget") || "Not specified";
      status.textContent = `Thanks, ${fd.get("name")}. Your inquiry (${services} • ${budget}) was captured locally — connect a backend endpoint to deliver emails.`;
      status.hidden = false;
      form.reset();
    });
  };

  // Scroll-linked word reveal, experience fade, nav blur, and parallax
  let ticking = false;
  let currentIsHome = true;
  const runScrollEffects = () => {
    ticking = false;
    const vh = window.innerHeight || 900;
    document.body.classList.toggle("has-nav-blur", !currentIsHome && window.scrollY > 4);

    app.querySelectorAll("[data-reveal-words]").forEach((block) => {
      const rect = block.getBoundingClientRect();
      const words = block.querySelectorAll(".reveal-word");
      if (!words.length) return;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
      const lit = progress * words.length;
      words.forEach((w, i) => {
        const local = Math.min(1, Math.max(0, lit - i));
        w.style.opacity = String(0.22 + local * 0.78);
      });
    });

    app.querySelectorAll("[data-exp-row]").forEach((row) => {
      const rect = row.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.92 - rect.top) / (vh * 0.28)));
      row.style.opacity = String(0.22 + p * 0.78);
    });

    app.querySelectorAll("[data-parallax]").forEach((el) => {
      const rect = el.parentElement.getBoundingClientRect();
      const center = (rect.top + rect.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(center * -28).toFixed(1)}px, 0)`;
    });
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(runScrollEffects);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  // Hash router
  const route = () => {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const path = raw.startsWith("/") ? raw : `/${raw}`;

    const isHome = path === "/";
    currentIsHome = isHome;
    const subMatch = path.match(/^\/portfolio\/([^/]+)\/([^/]+)$/);
    const detailMatch = path.match(/^\/portfolio\/([^/]+)$/);

    footer.hidden = isHome;

    if (isHome) {
      navBrand.href = "#/";
      navBrand.innerHTML = esc(D.site.name);
      document.title = D.site.title;
      renderHome();
    } else if (path === "/about") {
      navBrand.href = "#/";
      navBrand.innerHTML = `${arrowIcon()}<span>Home</span>`;
      document.title = `About – ${D.site.name}`;
      renderAbout();
    } else if (path === "/portfolio") {
      navBrand.href = "#/";
      navBrand.innerHTML = `${arrowIcon()}<span>Home</span>`;
      document.title = `Portfolio – ${D.site.name}`;
      renderPortfolio();
    } else if (subMatch) {
      const res = renderSubcategory(subMatch[1], subMatch[2]);
      if (!res) {
        location.hash = `#/portfolio/${subMatch[1]}`;
        return;
      }
      navBrand.href = `#/portfolio/${res.parent.slug}`;
      navBrand.innerHTML = `${arrowIcon()}<span>${esc(res.parent.title)}</span>`;
      document.title = `${res.sub.title} – ${res.parent.title}`;
    } else if (detailMatch) {
      navBrand.href = "#/portfolio";
      navBrand.innerHTML = `${arrowIcon()}<span>Back</span>`;
      const p = renderDetail(detailMatch[1]);
      document.title = p.title;
    } else if (path === "/contact") {
      navBrand.href = "#/";
      navBrand.innerHTML = `${arrowIcon()}<span>Home</span>`;
      document.title = `Contact – ${D.site.name}`;
      renderContact();
    } else {
      location.hash = "#/";
      return;
    }

    window.scrollTo(0, 0);
    runScrollEffects();
  };

  window.addEventListener("hashchange", route);
  route();
})();
