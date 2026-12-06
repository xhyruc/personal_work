(function () {
  const DATA = window.SITE_DATA;
  const STORAGE_KEY = "portfolio_lang";

  const state = {
    lang: getInitialLang(),
    activeCategory: "ALL",
    activeProjectId: null
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return navigator.language && navigator.language.toLowerCase().startsWith("zh")
      ? "zh"
      : "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : ""), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function render() {
    const t = DATA[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.metaTitle;

    // 1. 静态文案节点
    document.getElementById("brand-name").textContent = t.brand;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = getByPath(t, key);
    });

    // 2. 语言按钮高亮
    document.querySelectorAll(".lang-option").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.lang === state.lang);
    });

    // 3. Hero
    document.getElementById("hero-badge").textContent = t.hero.badge;
    document.getElementById("hero-title").textContent = t.hero.title;
    document.getElementById("hero-subtitle").textContent = t.hero.subtitle;
    document.getElementById("hero-tags").innerHTML = t.hero.tags
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    // 4. Highlights
    document.getElementById("metrics-grid").innerHTML = t.highlights
      .map(
        (m) => `
        <div class="metric-item">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
        </div>`
      )
      .join("");

    // 5. Filter + Projects
    renderFiltersAndProjects(t);

    // 6. Notes
    document.getElementById("notes-list").innerHTML = t.notes
      .map(
        (n) => `
        <article class="note-card">
          <div>
            <div class="note-meta">
              <span>${escapeHtml(n.date)}</span>
              <span>${escapeHtml(n.readTime)}</span>
            </div>
            <h3 class="note-title">${escapeHtml(n.title)}</h3>
            <p class="note-desc">${escapeHtml(n.desc)}</p>
          </div>
          <span class="note-tag">${escapeHtml(n.tag)}</span>
        </article>`
      )
      .join("");

    // 7. About
    document.getElementById("about-paragraphs").innerHTML = t.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("skills-group").innerHTML = t.about.skills
      .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
      .join("");

    document.getElementById("timeline-list").innerHTML = t.about.timeline
      .map(
        (item) => `
        <li class="timeline-item">
          <div class="timeline-period">${escapeHtml(item.period)}</div>
          <div class="timeline-role">${escapeHtml(item.role)}</div>
          <p class="timeline-desc">${escapeHtml(item.desc)}</p>
        </li>`
      )
      .join("");

    // 8. Contact & Footer
    document.getElementById("copy-email-btn").textContent =
      `${t.contact.copyBtn} · ${DATA.profile.email}`;

    document.getElementById("social-links").innerHTML = DATA.profile.socials
      .map(
        (s) =>
          `<a href="${escapeHtml(s.url)}" ${
            s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
          }>${escapeHtml(s.label)} ↗</a>`
      )
      .join("");

    document.getElementById("footer-copy").textContent = t.footer.copy;

    // 9. 如果详情弹窗正打开，同步刷新其语言
    if (state.activeProjectId) {
      openProjectModal(state.activeProjectId);
    }
  }

  function renderFiltersAndProjects(t) {
    const categories = Array.from(new Set(t.projects.map((p) => p.category)));
    if (state.activeCategory !== "ALL" && !categories.includes(state.activeCategory)) {
      state.activeCategory = "ALL";
    }

    const filterBar = document.getElementById("filter-bar");
    const filterItems = [{ key: "ALL", label: t.work.allFilter }].concat(
      categories.map((c) => ({ key: c, label: c }))
    );

    filterBar.innerHTML = filterItems
      .map(
        (item) => `
        <button
          type="button"
          class="filter-btn ${state.activeCategory === item.key ? "is-active" : ""}"
          data-category="${escapeHtml(item.key)}"
        >${escapeHtml(item.label)}</button>`
      )
      .join("");

    const visibleProjects =
      state.activeCategory === "ALL"
        ? t.projects
        : t.projects.filter((p) => p.category === state.activeCategory);

    document.getElementById("projects-grid").innerHTML = visibleProjects
      .map(
        (p) => `
        <article class="project-card" data-project-id="${escapeHtml(p.id)}" tabindex="0" role="button">
          <div>
            <div class="project-top">
              <span class="project-category">${escapeHtml(p.category)}</span>
              <span class="project-period">${escapeHtml(p.period)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="project-impact">
              ${p.impacts
                .map((imp) => `<span class="impact-chip">${escapeHtml(imp)}</span>`)
                .join("")}
            </div>
          </div>
          <div class="project-footer">
            <span>${escapeHtml(p.role)}</span>
            <span class="project-link-text">${escapeHtml(t.work.viewDetail)}</span>
          </div>
        </article>`
      )
      .join("");
  }

  function openProjectModal(projectId) {
    const t = DATA[state.lang];
    const project = t.projects.find((p) => p.id === projectId);
    if (!project) return;

    state.activeProjectId = projectId;
    document.getElementById("modal-category").textContent =
      `${project.category} · ${project.period}`;
    document.getElementById("modal-title").textContent = project.title;

    const labels = t.work.modalLabels;
    const maxVal = Math.max(...project.chart.map((c) => c.value), 1);

    const chartHtml = project.chart
      .map((c) => {
        const pct = Math.max(8, Math.round((c.value / maxVal) * 100));
        return `
          <div class="bar-row">
            <span class="bar-label" title="${escapeHtml(c.label)}">${escapeHtml(c.label)}</span>
            <div class="bar-track">
              <div class="bar-fill ${c.baseline ? "is-baseline" : ""}" style="width: ${pct}%"></div>
            </div>
            <span class="bar-value">${escapeHtml(c.display)}</span>
          </div>`;
      })
      .join("");

    document.getElementById("modal-body").innerHTML = `
      <div class="case-kpis">
        ${project.kpis
          .map(
            (k) => `
          <div class="case-kpi">
            <div class="case-kpi-val">${escapeHtml(k.value)}</div>
            <div class="case-kpi-label">${escapeHtml(k.label)}</div>
          </div>`
          )
          .join("")}
      </div>

      <div class="case-block">
        <h3>${escapeHtml(labels.context)}</h3>
        <p>${escapeHtml(project.context)}</p>
      </div>

      <div class="case-block">
        <h3>${escapeHtml(labels.approach)}</h3>
        <ul class="case-list">
          ${project.approach.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ul>
      </div>

      <div class="chart-box">
        <p class="chart-title">${escapeHtml(labels.chartTitle)}</p>
        ${chartHtml}
      </div>

      <div class="case-block">
        <h3>${escapeHtml(labels.impact)}</h3>
        <ul class="case-list">
          ${project.results.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
        </ul>
      </div>
    `;

    const modal = document.getElementById("project-modal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    state.activeProjectId = null;
    const modal = document.getElementById("project-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  // 事件绑定
  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    state.activeCategory = "ALL";
    saveLang(state.lang);
    render();
  });

  document.getElementById("filter-bar").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderFiltersAndProjects(DATA[state.lang]);
  });

  document.getElementById("projects-grid").addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    openProjectModal(card.dataset.projectId);
  });

  document.getElementById("projects-grid").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".project-card");
    if (!card) return;
    e.preventDefault();
    openProjectModal(card.dataset.projectId);
  });

  document.getElementById("modal-close").addEventListener("click", closeProjectModal);
  document.getElementById("project-modal").addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.activeProjectId) closeProjectModal();
  });

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = DATA.profile.email;
    const prefix = DATA[state.lang].contact.copiedToast;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`${prefix}${email}`);
    } catch (_) {
      showToast(email);
    }
  });

  render();
})();
