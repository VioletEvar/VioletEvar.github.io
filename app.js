/**
 * Bilingual Academic Homepage Controller
 * Handles EN/ZH i18n, theme persistence, publication topic filters,
 * expandable overviews, BibTeX modal, and smooth anchor highlighting.
 */

(function () {
  const data = window.SITE_DATA;
  const diagrams = window.SITE_DIAGRAMS;

  const ICONS = {
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    openreview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    lab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    quote: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
  };

  const state = {
    lang: resolveInitialLang(),
    theme: resolveInitialTheme(),
    filter: "all",
    expandedPubs: new Set(),
    activeBibtexId: null,
  };

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "zh") return urlLang;

    try {
      const saved = localStorage.getItem("homepage_lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {}

    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  function resolveInitialTheme() {
    try {
      const saved = localStorage.getItem("homepage_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "light";
  }

  function t(obj) {
    if (obj && typeof obj === "object" && ("en" in obj || "zh" in obj)) {
      return obj[state.lang] ?? obj.en;
    }
    return obj;
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#111215" : "#FAF9F6");
    }
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      const label =
        theme === "dark" ? t(data.ui.buttons.themeLight) : t(data.ui.buttons.themeDark);
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
    }
    try {
      localStorage.setItem("homepage_theme", theme);
    } catch (_) {}
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title =
      lang === "zh"
        ? `${t(data.profile.name)} · 上海交通大学`
        : `${t(data.profile.name)} · Shanghai Jiao Tong University`;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    try {
      localStorage.setItem("homepage_lang", lang);
    } catch (_) {}

    renderAll();
    applyTheme(state.theme);
  }

  function renderNavAndHeadings() {
    document.getElementById("brand-name").textContent = t(data.profile.name);

    document.querySelectorAll("[data-nav]").forEach((el) => {
      const key = el.dataset.nav;
      el.textContent = t(data.ui.nav[key]);
    });

    document.getElementById("heading-news").textContent = t(data.ui.sections.news);
    document.getElementById("heading-research").textContent = t(data.ui.sections.research);
    document.getElementById("subtitle-research").textContent = t(
      data.ui.sections.researchSubtitle
    );
    document.getElementById("heading-publications").textContent = t(
      data.ui.sections.publications
    );
    document.getElementById("subtitle-publications").textContent = t(
      data.ui.sections.publicationsSubtitle
    );
    document.getElementById("heading-education").textContent = t(
      data.ui.sections.education
    );

    document.getElementById("footer-note").textContent = t(data.ui.footer.note);
    document.getElementById("back-to-top").textContent = `${t(data.ui.footer.backToTop)} ↑`;
    document.getElementById("footer-scholar").href =
      state.lang === "zh"
        ? "https://scholar.google.com/citations?user=8XyVikEAAAAJ&hl=zh-CN"
        : "https://scholar.google.com/citations?user=8XyVikEAAAAJ&hl=en";
  }

  function renderHero() {
    const p = data.profile;
    document.getElementById("hero-eyebrow").textContent = t(p.eyebrow);
    document.getElementById("hero-name").textContent = t(p.name);
    document.getElementById("hero-role").textContent = `${t(p.role)} · ${t(p.affiliation)}`;

    document.getElementById("hero-bio").innerHTML = t(p.bio)
      .map((para) => `<p>${para}</p>`)
      .join("");

    document.getElementById("interest-list").innerHTML = t(p.interests)
      .map((item) => `<span class="interest-tag">${item}</span>`)
      .join("");

    document.getElementById("profile-links").innerHTML = p.links
      .map((link, idx) => {
        const href = t(link.url);
        const isExternal = href.startsWith("http");
        const primaryClass = idx === 0 ? " is-primary" : "";
        return `
          <a
            class="profile-link-btn${primaryClass}"
            href="${href}"
            ${isExternal ? 'target="_blank" rel="noopener"' : ""}
          >
            ${ICONS[link.icon] || ICONS.external}
            <span>${t(link.label)}</span>
          </a>
        `;
      })
      .join("");

    const avatarEl = document.getElementById("avatar-frame");
    if (p.avatar) {
      avatarEl.innerHTML = `<img src="${p.avatar}" alt="${t(p.name)}" />`;
    } else {
      avatarEl.innerHTML = diagrams.heroEmblem(p.monogram);
    }

    document.getElementById("meta-ledger").innerHTML = `
      <div class="meta-row">
        <dt>${t(data.ui.meta.affiliation)}</dt>
        <dd>${t(p.affiliation)}</dd>
      </div>
      <div class="meta-row">
        <dt>${t(data.ui.meta.lab)}</dt>
        <dd><a href="${p.lab.url}" target="_blank" rel="noopener">${p.lab.short}</a></dd>
      </div>
      <div class="meta-row">
        <dt>${t(data.ui.meta.advisor)}</dt>
        <dd><a href="${p.advisor.url}" target="_blank" rel="noopener">${t(p.advisor.name)}</a></dd>
      </div>
      <div class="meta-row">
        <dt>${t(data.ui.meta.email)}</dt>
        <dd><button type="button" class="meta-copy-btn" data-copy-email="${p.email}" title="${state.lang === "zh" ? "点击复制邮箱" : "Click to copy email"}">${p.email}</button></dd>
      </div>
      <div class="meta-row">
        <dt>${t(data.ui.meta.location)}</dt>
        <dd>${t(p.location)}</dd>
      </div>
    `;
  }

  function renderNews() {
    document.getElementById("news-list").innerHTML = data.news
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">${item.date}</span>
          <span class="news-tag${item.accent ? " is-accent" : ""}">${t(item.tag)}</span>
          <span class="news-text">${t(item.text)}</span>
        </li>
      `
      )
      .join("");
  }

  function renderPillars() {
    const shortToId = Object.fromEntries(
      data.publications.map((pub) => [pub.shortName, pub.id])
    );

    document.getElementById("pillar-grid").innerHTML = data.researchPillars
      .map(
        (pillar) => `
        <article class="pillar-card">
          <div>
            <span class="pillar-index">${pillar.index}</span>
            <h3 class="pillar-title">${t(pillar.title)}</h3>
            <p class="pillar-desc">${t(pillar.description)}</p>
          </div>
          <div class="pillar-refs">
            ${pillar.related
              .map(
                (name) =>
                  `<a class="pillar-ref-chip" href="#${shortToId[name] || "publications"}">${name}</a>`
              )
              .join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function isSelfCoFirst(pub) {
    return Array.isArray(pub.coFirst) && pub.coFirst.includes("Yitian Liu");
  }

  function getSortedPublications() {
    return [...data.publications].sort((a, b) =>
      (b.sortDate || "").localeCompare(a.sortDate || "")
    );
  }

  function renderFilters() {
    const pubs = getSortedPublications();
    const keys = ["all", "cofirst", "rl", "generative", "architecture"];
    const counts = {
      all: pubs.length,
      cofirst: pubs.filter(isSelfCoFirst).length,
      rl: pubs.filter((p) => p.categories.includes("rl")).length,
      generative: pubs.filter((p) => p.categories.includes("generative")).length,
      architecture: pubs.filter((p) => p.categories.includes("architecture")).length,
    };

    document.getElementById("filter-bar").innerHTML = keys
      .map(
        (key) => `
        <button
          type="button"
          class="filter-btn${state.filter === key ? " is-active" : ""}"
          role="tab"
          aria-selected="${state.filter === key}"
          data-filter="${key}"
        >
          <span>${t(data.ui.filters[key])}</span>
          <span class="filter-count">${counts[key]}</span>
        </button>
      `
      )
      .join("");
  }

  function formatAuthors(authors, coFirst = []) {
    const coFirstSet = new Set(coFirst);
    return authors
      .map((name) => {
        const mark = coFirstSet.has(name)
          ? '<sup class="cofirst-star" title="Equal contribution">*</sup>'
          : "";
        return name === "Yitian Liu"
          ? `<span class="author-self">${name}${mark}</span>`
          : `${name}${mark}`;
      })
      .join(", ");
  }

  function renderPublications() {
    const sorted = getSortedPublications();
    const items =
      state.filter === "all"
        ? sorted
        : state.filter === "cofirst"
          ? sorted.filter(isSelfCoFirst)
          : sorted.filter((p) => p.categories.includes(state.filter));

    const linkIcon = (type) => {
      if (type === "code") return ICONS.code;
      if (type === "pdf") return ICONS.file;
      return ICONS.external;
    };

    document.getElementById("pub-list").innerHTML = items
      .map((pub) => {
        const primaryUrl = pub.links[0]?.url || "#";
        const isExpanded = state.expandedPubs.has(pub.id);
        const venueLabel =
          pub.venue.isConference && !pub.venue.date.includes(" ")
            ? pub.venue.short
            : `${pub.venue.short} · ${pub.venue.date}`;

        const badgesHtml = t(pub.badges)
          .map((badge) => {
            const isFirst =
              badge.toLowerCase().includes("first") || badge.includes("一作");
            return `<span class="metric-badge${isFirst ? " is-first" : ""}">${badge}</span>`;
          })
          .join("");

        const linksHtml = pub.links
          .map(
            (link) => `
            <a class="pub-btn" href="${link.url}" target="_blank" rel="noopener">
              ${linkIcon(link.type)}
              <span>${t(data.ui.buttons[link.type])}</span>
            </a>
          `
          )
          .join("");

        return `
          <article class="pub-card" id="${pub.id}">
            <a class="pub-figure" href="${primaryUrl}" target="_blank" rel="noopener" aria-label="${pub.shortName}">
              ${diagrams.paper(pub.diagram)}
            </a>
            <div class="pub-body">
              <div class="pub-meta-row">
                <span class="venue-badge${pub.venue.isConference ? " is-conf" : ""}">${venueLabel}</span>
                ${badgesHtml}
              </div>

              <h3 class="pub-title">
                <a href="${primaryUrl}" target="_blank" rel="noopener">${pub.title}</a>
              </h3>

              <p class="pub-authors">${formatAuthors(pub.authors, pub.coFirst)}</p>

              <p class="pub-tldr">${t(pub.tldr)}</p>

              <div class="pub-actions">
                ${linksHtml}
                <button
                  type="button"
                  class="pub-btn is-toggle"
                  data-toggle-highlights="${pub.id}"
                  aria-expanded="${isExpanded}"
                  aria-controls="highlights-${pub.id}"
                >
                  ${ICONS.chevron}
                  <span>${isExpanded ? t(data.ui.buttons.hideSummary) : t(data.ui.buttons.summary)}</span>
                </button>
                <button type="button" class="pub-btn" data-open-bibtex="${pub.id}">
                  ${ICONS.quote}
                  <span>${t(data.ui.buttons.bibtex)}</span>
                </button>
              </div>

              <div class="pub-highlights" id="highlights-${pub.id}" ${isExpanded ? "" : "hidden"}>
                <ul>
                  ${t(pub.highlights)
                    .map((point) => `<li>${point}</li>`)
                    .join("")}
                </ul>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderEducation() {
    document.getElementById("edu-list").innerHTML = data.education
      .map(
        (edu) => `
        <article class="edu-card">
          <div class="edu-period">${t(edu.period)}</div>
          <div>
            <h3 class="edu-degree">${t(edu.degree)}</h3>
            <p class="edu-institution">${t(edu.institution)}</p>
            <p class="edu-detail">${t(edu.detail)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderAll() {
    renderNavAndHeadings();
    renderHero();
    renderNews();
    renderPillars();
    renderFilters();
    renderPublications();
    renderEducation();
    updateBibtexModalLabels();
  }

  /* ---------- BibTeX Modal ---------- */
  const modal = document.getElementById("bibtex-modal");
  const modalTitle = document.getElementById("bibtex-modal-title");
  const modalCode = document.getElementById("bibtex-content");
  const copyBtn = document.getElementById("bibtex-copy");
  const dismissBtn = document.getElementById("bibtex-dismiss");
  const closeBtn = document.getElementById("bibtex-close");

  function updateBibtexModalLabels() {
    copyBtn.textContent = t(data.ui.buttons.copy);
    dismissBtn.textContent = t(data.ui.buttons.close);
    closeBtn.setAttribute("aria-label", t(data.ui.buttons.close));
  }

  function openBibtexModal(pubId) {
    const pub = data.publications.find((p) => p.id === pubId);
    if (!pub) return;
    state.activeBibtexId = pubId;
    modalTitle.textContent = pub.title;
    modalCode.textContent = pub.bibtex;
    updateBibtexModalLabels();
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    copyBtn.focus();
  }

  function closeBibtexModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.activeBibtexId = null;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  async function copyBibtex() {
    const text = modalCode.textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    copyBtn.textContent = `${t(data.ui.buttons.copied)} ✓`;
    showToast(state.lang === "zh" ? "BibTeX 已复制到剪贴板" : "BibTeX copied to clipboard");
    setTimeout(() => {
      copyBtn.textContent = t(data.ui.buttons.copy);
    }, 1800);
  }

  /* ---------- Smooth Jump & Highlight for Paper Anchors ---------- */
  function jumpToPublication(pubId) {
    if (state.filter !== "all") {
      state.filter = "all";
      renderFilters();
      renderPublications();
    }
    const card = document.getElementById(pubId);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("is-highlighted");
    setTimeout(() => card.classList.remove("is-highlighted"), 1600);
  }

  /* ---------- Event Delegation ---------- */
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest(".lang-btn");
    if (langBtn) {
      applyLang(langBtn.dataset.lang);
      return;
    }

    const filterBtn = e.target.closest(".filter-btn");
    if (filterBtn) {
      state.filter = filterBtn.dataset.filter;
      renderFilters();
      renderPublications();
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-highlights]");
    if (toggleBtn) {
      const pubId = toggleBtn.dataset.toggleHighlights;
      if (state.expandedPubs.has(pubId)) {
        state.expandedPubs.delete(pubId);
      } else {
        state.expandedPubs.add(pubId);
      }
      renderPublications();
      return;
    }

    const bibBtn = e.target.closest("[data-open-bibtex]");
    if (bibBtn) {
      openBibtexModal(bibBtn.dataset.openBibtex);
      return;
    }

    const copyEmailBtn = e.target.closest("[data-copy-email]");
    if (copyEmailBtn) {
      const email = copyEmailBtn.dataset.copyEmail;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      showToast(
        state.lang === "zh" ? `已复制邮箱：${email}` : `Email copied: ${email}`
      );
      return;
    }

    const pubAnchor = e.target.closest('a[href^="#pub-"]');
    if (pubAnchor) {
      e.preventDefault();
      jumpToPublication(pubAnchor.getAttribute("href").slice(1));
      return;
    }
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  copyBtn.addEventListener("click", copyBibtex);
  closeBtn.addEventListener("click", closeBibtexModal);
  dismissBtn.addEventListener("click", closeBibtexModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeBibtexModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeBibtexModal();
    }
  });

  /* ---------- Active Navigation Section Observer ---------- */
  const navLinks = new Map();
  document.querySelectorAll(".nav-link[data-nav]").forEach((link) => {
    navLinks.set(link.dataset.nav, link);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((el) => el.classList.remove("is-active"));
            const active = navLinks.get(entry.target.id);
            if (active) active.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    ["about", "research", "publications", "education"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) observer.observe(sec);
    });
  }

  /* ---------- Boot ---------- */
  applyTheme(state.theme);
  applyLang(state.lang);
})();
