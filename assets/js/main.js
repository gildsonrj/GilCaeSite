(() => {
  const COPY = {
    en: {
      "nav.projects": "Projects",
      "nav.metalhead": "Metalhead",
      "nav.videos": "Videos",
      "nav.reels": "Reels",
      "nav.about": "About",
      "nav.support": "Support",
      "hero.title": "Real robots built from scratch.",
      "hero.copy": "Gil Cae designs, 3D prints, wires, and programs quadruped robots, motorized instruments, and hardware experiments in Brazil.",
      "hero.cta": "Watch Metalhead film",
      "projects.title": "Selected builds",
      "projects.all": "All",
      "projects.robotics": "Robotics",
      "projects.music": "Music tech",
      "projects.games": "Games",
      "status.active": "In progress",
      "status.done": "Completed",
      "metalhead.title": "Metalhead from screen to workbench",
      "metalhead.copy": "Since 2019, this Black Mirror quadruped robot has evolved from a first 3D-printed shell into an ESP32-controlled machine with inverse kinematics and LiDAR.",
      "metalhead.watch": "Play build log",
      "videos.title": "YouTube builds and shorts",
      "videos.channel": "Open YouTube channel",
      "videos.all": "All",
      "videos.long": "Full videos",
      "videos.short": "Shorts",
      "videos.views": "views",
      "videos.more": "Show all videos",
      "videos.less": "Show fewer videos",
      "reels.title": "Short updates on Instagram",
      "reels.follow": "Follow @gilcaerobotics",
      "reels.plays": "plays",
      "about.title": "Hi, I'm Gil.",
      "about.p1": "I design, print, wire, and program robots in Brazil, documenting every step from first sketches to broken parts. My workflow moves from Blender and CAD into simulation, 3D printing, ESP32 electronics, and custom web control software.",
      "about.p2": "Quick bench tests go to Instagram and YouTube Shorts, while full mechanical builds live on YouTube. Every prototype is shared openly so other makers can learn from the process.",
      "about.toolbox": "Workshop toolbox",
      "support.title": "Help build the next robot",
      "support.copy": "Back new prototypes, servo motors, sensors, and open build logs through Patreon, or follow the workshop on YouTube and Instagram.",
      "support.cta": "Support on Patreon",
      "footer.note": "Built with curiosity and servo motors.",
      "footer.classic": "Classic version ↗",
    },
    pt: {
      "nav.projects": "Projetos",
      "nav.metalhead": "Metalhead",
      "nav.videos": "Vídeos",
      "nav.reels": "Reels",
      "nav.about": "Sobre",
      "nav.support": "Apoie",
      "hero.title": "Robôs reais feitos do zero.",
      "hero.copy": "Gil Cae projeta, imprime em 3D, monta a eletrônica e programa robôs quadrúpedes, instrumentos motorizados e experimentos de hardware no Brasil.",
      "hero.cta": "Assistir ao filme do Metalhead",
      "projects.title": "Projetos selecionados",
      "projects.all": "Todos",
      "projects.robotics": "Robótica",
      "projects.music": "Música",
      "projects.games": "Jogos",
      "status.active": "Em andamento",
      "status.done": "Concluído",
      "metalhead.title": "Metalhead da tela para a bancada",
      "metalhead.copy": "Desde 2019, o robô quadrúpede inspirado em Black Mirror evoluiu de uma primeira carcaça impressa em 3D para uma máquina com ESP32, cinemática inversa e LiDAR.",
      "metalhead.watch": "Assistir ao registro",
      "videos.title": "Vídeos e Shorts no YouTube",
      "videos.channel": "Abrir canal no YouTube",
      "videos.all": "Todos",
      "videos.long": "Vídeos longos",
      "videos.short": "Shorts",
      "videos.views": "visualizações",
      "videos.more": "Ver todos os vídeos",
      "videos.less": "Mostrar menos vídeos",
      "reels.title": "Bastidores no Instagram",
      "reels.follow": "Seguir @gilcaerobotics",
      "reels.plays": "reproduções",
      "about.title": "Oi, eu sou o Gil.",
      "about.p1": "Eu projeto, imprimo, cabeio e programo robôs no Brasil, documentando cada etapa dos primeiros esboços às peças quebradas. Meu fluxo vai do Blender e CAD para simulação, impressão 3D, eletrônica com ESP32 e software próprio de controle via web.",
      "about.p2": "Os testes rápidos de bancada vão para o Instagram e YouTube Shorts, enquanto as montagens completas ficam no YouTube. Cada protótipo é compartilhado abertamente para inspirar outros makers.",
      "about.toolbox": "Ferramentas da oficina",
      "support.title": "Ajude a construir o próximo robô",
      "support.copy": "Apoie novos protótipos, servomotores, sensores e registros completos pelo Patreon, ou acompanhe a oficina no YouTube e Instagram.",
      "support.cta": "Apoiar no Patreon",
      "footer.note": "Feito com curiosidade e servomotores.",
      "footer.classic": "Versão clássica ↗",
    },
  };

  let lang = localStorage.getItem("gilcae_lang") === "pt" ? "pt" : "en";
  let projectFilter = "all";
  let videoFilter = "all";
  let showAllVideos = false;
  let activeMilestoneIndex = TIMELINE.length - 2; // Default to Metalhead MARK I IK test

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const t = (key) => COPY[lang][key] || COPY.en[key] || key;

  function resolveAsset(path) {
    return path || "";
  }

  function ytThumb(id, quality = "hqdefault") {
    return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
  }

  function formatNumber(n) {
    return new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US").format(n);
  }

  function cleanText(str) {
    return String(str)
      .replace(/(\d{4})\s*[—–]\s*(\d{4})/g, "$1-$2")
      .replace(/\s[—–]\s/g, ": ")
      .replace(/[—–]/g, "-");
  }

  function applyStaticCopy() {
    document.documentElement.lang = lang;
    $$("[data-t]").forEach((el) => {
      el.textContent = t(el.dataset.t);
    });
    $$(".lang-option").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  function renderProjects() {
    const grid = $("#projectGrid");
    const items = projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

    grid.innerHTML = items.map((p, idx) => {
      const isFeatured = projectFilter === "all" && idx === 0;
      const statusLabel = p.status === "active" ? t("status.active") : t("status.done");
      const yearClean = cleanText(p.year);
      const title = cleanText(p.title[lang]);
      const desc = cleanText(p.desc[lang]);
      const specs = p.tags.join(" · ");

      return `
        <button type="button" class="project-item ${isFeatured ? "is-featured" : ""}" data-video="${p.video}" data-caption="${title.replace(/"/g, "&quot;")}">
          <div class="project-media">
            <img src="${resolveAsset(p.image)}" alt="${title.replace(/"/g, "&quot;")}" loading="lazy">
            <span class="play-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5.14v13.72L19 12 8 5.14z"/></svg>
            </span>
          </div>
          <div class="project-body">
            <span class="meta-text tabular">${yearClean} · ${statusLabel}</span>
            <h3>${title}</h3>
            <p class="project-desc">${desc}</p>
            <span class="project-specs">${specs}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderStage() {
    const item = TIMELINE[activeMilestoneIndex] || TIMELINE[0];
    const title = cleanText(item.title[lang]);
    $("#stageImage").src = ytThumb(item.video, "hqdefault");
    $("#stageImage").alt = title;
    $("#stageDate").textContent = item.date;
    $("#stageTitle").textContent = title;
    $("#stagePlayBtn").dataset.video = item.video;
    $("#stagePlayBtn").dataset.caption = title;
    $("#stageWatchLink").dataset.video = item.video;
    $("#stageWatchLink").dataset.caption = title;

    const rail = $("#milestoneRail");
    rail.innerHTML = TIMELINE.map((m, idx) => {
      const mTitle = cleanText(m.title[lang]);
      const active = idx === activeMilestoneIndex;
      return `
        <li>
          <button type="button" class="milestone-btn ${active ? "is-active" : ""}" data-milestone="${idx}" aria-current="${active ? "true" : "false"}">
            <span class="milestone-date tabular">${m.date}</span>
            <span class="milestone-name">${mTitle}</span>
            <span class="milestone-arrow" aria-hidden="true">${active ? "●" : "→"}</span>
          </button>
        </li>
      `;
    }).join("");
  }

  function renderVideos() {
    const grid = $("#videoGrid");
    const moreWrap = $("#videoMoreWrap");
    const moreBtn = $("#videoMoreBtn");

    const filtered = videoFilter === "all"
      ? VIDEOS
      : VIDEOS.filter((v) => v.type === videoFilter);

    const limit = showAllVideos ? filtered.length : 6;
    const visible = filtered.slice(0, limit);

    grid.innerHTML = visible.map((v) => {
      const title = cleanText(v.title);
      const thumb = ytThumb(v.id, v.thumb || "hqdefault");
      return `
        <button type="button" class="video-item" data-video="${v.id}" data-caption="${title.replace(/"/g, "&quot;")}">
          <div class="video-thumb">
            <img src="${thumb}" alt="${title.replace(/"/g, "&quot;")}" loading="lazy">
            <span class="play-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5.14v13.72L19 12 8 5.14z"/></svg>
            </span>
          </div>
          <h3>${title}</h3>
          <div class="video-meta tabular">
            <span>${v.date}</span>
            <span>·</span>
            <span>${formatNumber(v.views)} ${t("videos.views")}</span>
          </div>
        </button>
      `;
    }).join("");

    if (filtered.length > 6) {
      moreWrap.hidden = false;
      moreBtn.textContent = showAllVideos ? t("videos.less") : t("videos.more");
    } else {
      moreWrap.hidden = true;
    }
  }

  function renderReels() {
    const strip = $("#reelStrip");
    strip.innerHTML = REELS.map((r) => {
      const caption = cleanText(r.caption);
      return `
        <a href="https://www.instagram.com/reel/${r.id}/" target="_blank" rel="noopener" class="reel-card">
          <div class="reel-frame">
            <img src="assets/img/reel-${r.id}.jpg" alt="${caption.replace(/"/g, "&quot;")}" loading="lazy">
          </div>
          <span class="reel-caption">${caption}</span>
          <span class="meta-text tabular">${formatNumber(r.plays)} ${t("reels.plays")}</span>
        </a>
      `;
    }).join("");
  }

  function renderAll() {
    applyStaticCopy();
    renderProjects();
    renderStage();
    renderVideos();
    renderReels();
  }

  // Video Modal
  const modal = $("#videoModal");
  const modalPlayer = $("#modalPlayer");
  const modalCaption = $("#modalCaption");

  function openVideo(id, caption) {
    modalCaption.textContent = caption || "Gil Cae Robotics";
    modalPlayer.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="${(caption || "YouTube video").replace(/"/g, "&quot;")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    modal.showModal();
  }

  function closeVideo() {
    modal.close();
    modalPlayer.innerHTML = "";
  }

  $("#modalClose").addEventListener("click", closeVideo);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeVideo();
  });
  modal.addEventListener("cancel", () => {
    modalPlayer.innerHTML = "";
  });

  // Event delegation for video buttons & milestones
  document.addEventListener("click", (e) => {
    const milestoneBtn = e.target.closest("[data-milestone]");
    if (milestoneBtn) {
      activeMilestoneIndex = Number(milestoneBtn.dataset.milestone);
      renderStage();
      return;
    }

    const videoTrigger = e.target.closest("[data-video]");
    if (videoTrigger) {
      openVideo(videoTrigger.dataset.video, videoTrigger.dataset.caption);
    }
  });

  // Segmented controls
  $("#projectFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    projectFilter = btn.dataset.filter;
    $$("#projectFilters .segmented-item").forEach((el) => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderProjects();
  });

  $("#videoFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    videoFilter = btn.dataset.filter;
    showAllVideos = false;
    $$("#videoFilters .segmented-item").forEach((el) => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderVideos();
  });

  $("#videoMoreBtn").addEventListener("click", () => {
    showAllVideos = !showAllVideos;
    renderVideos();
  });

  // Reels scroll buttons
  $("#reelsPrev").addEventListener("click", () => {
    $("#reelStrip").scrollBy({ left: -520, behavior: "smooth" });
  });

  $("#reelsNext").addEventListener("click", () => {
    $("#reelStrip").scrollBy({ left: 520, behavior: "smooth" });
  });

  // Language switch
  $$(".lang-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem("gilcae_lang", lang);
      renderAll();
    });
  });

  // Sticky header surface separation on scroll
  const header = $("#siteHeader");
  function syncHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  // Mobile nav drawer
  const menuToggle = $("#menuToggle");
  const siteNav = $("#siteNav");
  menuToggle.addEventListener("click", () => {
    const open = !siteNav.classList.contains("is-open");
    siteNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Footer year & initial render
  $("#year").textContent = new Date().getFullYear();
  renderAll();
})();
