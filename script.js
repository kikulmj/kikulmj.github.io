(() => {
  const root = document.documentElement;
  const body = document.body;

  // --- Language & Theme ---
  const applyLanguage = (lang) => {
    const isEn = lang === "en";
    root.dataset.lang = lang;
    root.lang = isEn ? "en" : "zh-CN";
    const nextTitle = isEn ? body.dataset.titleEn : body.dataset.titleZh;
    if (nextTitle) document.title = nextTitle;

    document.querySelectorAll(".js-lang-toggle").forEach((btn) => {
      btn.setAttribute("aria-label", isEn ? "切换到中文" : "Switch to English");
    });

    const searchInput = document.querySelector("#site-search");
    if (searchInput) {
      searchInput.placeholder = isEn
        ? "Search posts, projects, or resources..."
        : "搜索博客、章节、开源作品或学习资源…";
      if (searchInput.value.trim()) renderSearchResults(searchInput.value);
    }

    const tocHandle = document.querySelector(".toc-handle");
    if (tocHandle) {
      tocHandle.setAttribute("aria-label", isEn ? "Toggle table of contents" : "打开或关闭目录");
    }

    syncThemeUi();
  };

  const syncThemeUi = () => {
    const isDark = root.dataset.theme === "dark";
    const isEn = root.dataset.lang === "en";
    const nextLabel = isDark
      ? (isEn ? "Light mode" : "浅色主题")
      : (isEn ? "Dark mode" : "深色主题");
    const ariaLabel = isDark
      ? (isEn ? "Switch to light theme" : "切换到浅色主题")
      : (isEn ? "Switch to dark theme" : "切换到深色主题");

    document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
      btn.setAttribute("aria-label", ariaLabel);
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute("title", nextLabel);
      const label = btn.querySelector(".label-text");
      if (label) label.textContent = nextLabel;
    });

    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", isDark ? "#1c1b19" : "#faf9f5");
    });
  };

  let storedLang = null;
  let storedTheme = null;
  try {
    storedLang = localStorage.getItem("kiku-lang");
    storedTheme = localStorage.getItem("kiku-theme");
  } catch {}

  root.dataset.theme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : "light";
  syncThemeUi();

  // --- Client-side Site Search Index ---
  const SEARCH_INDEX = [
    {
      titleZh: "我的 Omarchy 多设备配置",
      titleEn: "Omarchy multi-device setup",
      descZh: "博客 · Caddy 媒体库、平板手写副屏、scrcpy 与 Tailscale。",
      descEn: "Blog · Caddy media server, tablet second screen, scrcpy, and Tailscale.",
      typeZh: "博客",
      typeEn: "Blog",
      href: "blog-omarchy.html",
      keywords: "omarchy hyprland caddy lumen sunshine moonlight scrcpy tailscale taildrop ufw linux 多设备 副屏 媒体库"
    },
    {
      titleZh: "缩小 LUKS + btrfs 分区",
      titleEn: "Shrinking a LUKS + btrfs partition",
      descZh: "博客 · 先缩文件系统，再缩分区，最后扩回。",
      descEn: "Blog · Shrink filesystem first, then partition, then grow back.",
      typeZh: "博客",
      typeEn: "Blog",
      href: "blog-luks-btrfs.html",
      keywords: "luks btrfs 分区 磁盘 缩小 resize cryptsetup fdisk parted linux 系统 避坑"
    },
    {
      titleZh: "关于 vibecoding 的一些经历和看法",
      titleEn: "Experiences and thoughts on vibecoding",
      descZh: "第一篇博客：从工具到能力、OpenClaw、dsh-jupyter 与模型的局限。",
      descEn: "First blog post: tools vs. ability, OpenClaw, dsh-jupyter, and model limits.",
      typeZh: "博客",
      typeEn: "Blog",
      href: "blog-vibecoding.html",
      keywords: "vibecoding blog 博客 随笔 ai agent openclaw hermes mimoclaw claude code codex dsh 模型 局限"
    },
    {
      titleZh: "工具不是能力",
      titleEn: "Tools aren't ability",
      descZh: "博客章节 · 用过哪些 AI Agent，以及为什么不必炫耀工具数量。",
      descEn: "Section · Why counting tools matters less than building transferable skills.",
      typeZh: "章节",
      typeEn: "Section",
      href: "blog-vibecoding.html#s1",
      keywords: "工具 能力 嘉豪 晨光 小米 得力 hermes aider mimo claude codewhale"
    },
    {
      titleZh: "对 AI Agent 的最初探索",
      titleEn: "First steps with AI agents",
      descZh: "博客章节 · OpenClaw、WSL、Linux 与免费 token 体验。",
      descEn: "Section · OpenClaw, WSL setup, Linux, and free token quotas.",
      typeZh: "章节",
      typeEn: "Section",
      href: "blog-vibecoding.html#s2",
      keywords: "openclaw wsl linux shell node.js longcat 小米 mimo qq 微信"
    },
    {
      titleZh: "dsh-jupyter——第一次 vibecoding",
      titleEn: "dsh-jupyter — first vibecoding",
      descZh: "博客章节 · 通宵做出 demo、破甲模型、不要重复造轮子。",
      descEn: "Section · Overnight plugin build and avoiding needless wheel reinvention.",
      typeZh: "章节",
      typeEn: "Section",
      href: "blog-vibecoding.html#s3",
      keywords: "dsh-jupyter colab gemini dsh-web 破甲 反代"
    },
    {
      titleZh: "模型的局限",
      titleEn: "Limits of models",
      descZh: "博客章节 · 系统盘加密、上下文与 benchmark。",
      descEn: "Section · Disk encryption bugs, context limits, and benchmarks.",
      typeZh: "章节",
      typeEn: "Section",
      href: "blog-vibecoding.html#s4",
      keywords: "模型 局限 benchmark radar 逆向"
    },
    {
      titleZh: "延伸学习资源（13 项）",
      titleEn: "Curated learning resources (13 links)",
      descZh: "OpenAI Academy、Anthropic Academy、Hugging Face、MCP 等。",
      descEn: "OpenAI Academy, Anthropic Academy, Hugging Face Learn, MCP, and more.",
      typeZh: "资源",
      typeEn: "Resources",
      href: "blog-vibecoding.html#s5",
      keywords: "学习资源 openai anthropic hugging face deeplearning kaggle fast.ai prompt benchmark radar microsoft google ml cookbook mcp claude code docs"
    },
    {
      titleZh: "dler",
      titleEn: "dler",
      descZh: "Codex 风格的 yt-dlp 终端界面，为 Omarchy 下载工作流打造。",
      descEn: "A Codex-inspired yt-dlp TUI built for Omarchy download workflows.",
      typeZh: "作品",
      typeEn: "Project",
      href: "works.html#dler",
      keywords: "dler yt-dlp tui cli python omarchy 下载 终端 开源作品"
    },
    {
      titleZh: "dsh-jupyter",
      titleEn: "dsh-jupyter",
      descZh: "DeepSeek Harness Web GUI 的 notebook 工作台与本地 shell 插件。",
      descEn: "Notebook workbench and local shell plugin for DeepSeek Harness Web GUI.",
      typeZh: "作品",
      typeEn: "Project",
      href: "works.html#dsh-jupyter",
      keywords: "dsh-jupyter typescript python javascript jupyter notebook plugin 开源作品"
    },
    {
      titleZh: "hohhot-temp-data-analysis",
      titleEn: "hohhot-temp-data-analysis",
      descZh: "呼和浩特气温数据分析练习：清洗、统计与可视化。",
      descEn: "Hohhot temperature data analysis: cleaning, stats, and visualization.",
      typeZh: "作品",
      typeEn: "Project",
      href: "works.html#hohhot",
      keywords: "hohhot 呼和浩特 气温 数据分析 pandas jupyter visualization 开源作品"
    },
    {
      titleZh: "关于我",
      titleEn: "About Kiku",
      descZh: "中南民族大学数据科学在读，坐标武汉，近期动态与常用工具。",
      descEn: "Data science student at South-Central Minzu University in Wuhan.",
      typeZh: "页面",
      typeEn: "Page",
      href: "about.html",
      keywords: "关于 about kiku 武汉 中南民族大学 数据科学 最近在忙 now linux python typescript"
    }
  ];

  const searchInput = document.querySelector("#site-search");
  const searchResults = document.querySelector("#search-results");
  const searchClear = document.querySelector("#search-clear");
  const searchKbd = document.querySelector("#search-kbd");

  const renderSearchResults = (raw) => {
    if (!searchResults) return;
    const q = raw.trim().toLowerCase();
    const isEn = root.dataset.lang === "en";

    if (searchClear) searchClear.hidden = !q;
    if (searchKbd) searchKbd.hidden = !!q;

    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matches = SEARCH_INDEX.filter((item) => {
      const hay = `${item.titleZh} ${item.titleEn} ${item.descZh} ${item.descEn} ${item.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    searchResults.hidden = false;
    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = isEn
        ? `No results for “${raw.trim()}”`
        : `没有找到与「${raw.trim()}」相关的内容`;
      searchResults.innerHTML = "";
      searchResults.appendChild(empty);
      return;
    }

    const metaText = isEn
      ? `${matches.length} result${matches.length > 1 ? "s" : ""}`
      : `找到 ${matches.length} 条结果`;

    const itemsHtml = matches
      .slice(0, 8)
      .map((item) => {
        const title = isEn ? item.titleEn : item.titleZh;
        const desc = isEn ? item.descEn : item.descZh;
        const type = isEn ? item.typeEn : item.typeZh;
        return `<a class="search-result-item" href="${item.href}">
          <div class="search-result-main">
            <div class="search-result-title">${title}</div>
            <div class="search-result-desc">${desc}</div>
          </div>
          <span class="search-result-type">${type}</span>
        </a>`;
      })
      .join("");

    searchResults.innerHTML = `<div class="search-results-meta">${metaText}</div>${itemsHtml}`;
  };

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = "";
        renderSearchResults("");
        searchInput.blur();
      } else if (e.key === "Enter") {
        const firstLink = searchResults.querySelector("a.search-result-item");
        if (firstLink) {
          e.preventDefault();
          window.location.href = firstLink.getAttribute("href");
        }
      }
    });

    if (searchClear) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        renderSearchResults("");
        searchInput.focus();
      });
    }

    document.querySelectorAll("[data-search-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchInput.value = btn.dataset.searchHint || "";
        renderSearchResults(searchInput.value);
        searchInput.focus();
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        searchResults.hidden = true;
      }
    });
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) renderSearchResults(searchInput.value);
    });

    document.addEventListener("keydown", (e) => {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement !== searchInput &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName || "")
      ) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  applyLanguage(storedLang === "en" ? "en" : "zh");

  document.querySelectorAll(".js-lang-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.dataset.lang === "zh" ? "en" : "zh";
      applyLanguage(next);
      try { localStorage.setItem("kiku-lang", next); } catch {}
    });
  });

  document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      syncThemeUi();
      try { localStorage.setItem("kiku-theme", next); } catch {}
    });
  });

  // --- Sidebar Collapse (Desktop) & Drawer (Mobile) ---
  try {
    if (localStorage.getItem("kiku-sidebar") === "collapsed" && window.innerWidth > 780) {
      body.classList.add("sidebar-collapsed");
    }
  } catch {}

  document.querySelectorAll(".js-sidebar-collapse").forEach((btn) => {
    btn.addEventListener("click", () => {
      body.classList.toggle("sidebar-collapsed");
      try {
        localStorage.setItem(
          "kiku-sidebar",
          body.classList.contains("sidebar-collapsed") ? "collapsed" : "expanded"
        );
      } catch {}
    });
  });

  const closeMobileNav = () => body.classList.remove("mobile-nav-open");
  document.querySelectorAll(".js-mobile-menu").forEach((btn) => {
    btn.addEventListener("click", () => body.classList.toggle("mobile-nav-open"));
  });
  document.querySelectorAll(".sidebar-backdrop").forEach((el) => {
    el.addEventListener("click", closeMobileNav);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileNav();
  });

  // --- Footer Year & Wuhan Live Clock ---
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const updateClock = () => {
      const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      clock.textContent = `Wuhan · ${time}`;
    };
    updateClock();
    setInterval(updateClock, 30_000);
  }

  // --- Toast helper ---
  const showToast = (msg) => {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };

  document.querySelectorAll(".js-copy-link").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const isEn = root.dataset.lang === "en";
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast(isEn ? "Link copied" : "链接已复制");
      } catch {
        showToast(isEn ? "Copy failed" : "复制失败，请手动复制地址栏");
      }
    });
  });

  document.querySelectorAll(".js-copy-key").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const isEn = root.dataset.lang === "en";
      const keyEl = document.querySelector("#pgp-public-key");
      const key = keyEl ? `${keyEl.textContent.trim()}\n` : "";
      if (!key) return;
      try {
        await navigator.clipboard.writeText(key);
        showToast(isEn ? "PGP key copied" : "公钥已复制");
      } catch {
        showToast(isEn ? "Copy failed" : "复制失败，请展开后手动复制");
      }
    });
  });

  // --- Blog Filter Chips (blog.html) ---
  const filterChips = document.querySelectorAll("[data-filter]");
  if (filterChips.length) {
    const items = document.querySelectorAll("[data-category]");
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = chip.dataset.filter;
        filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        items.forEach((item) => {
          const cats = (item.dataset.category || "").split(" ");
          item.hidden = target !== "all" && !cats.includes(target);
        });
      });
    });
  }

  // --- Reading Progress Bar & TOC Scroll Spy (blog-vibecoding.html) ---
  const progressBar = document.querySelector(".reading-progress");
  const tocLinks = document.querySelectorAll(".toc-list a[href^='#']");
  const sections = Array.from(tocLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (progressBar || sections.length) {
    const onScroll = () => {
      if (progressBar) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(1)}%`;
      }
      if (sections.length) {
        let currentId = sections[0].id;
        for (const sec of sections) {
          if (sec.getBoundingClientRect().top <= 130) {
            currentId = sec.id;
          }
        }
        tocLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();

// TOC drawer: edge handle click + long-press right edge + Escape close
(function () {
  var toc = document.querySelector('.article-toc');
  if (!toc) return;
  var isEn = document.documentElement.dataset.lang === 'en';
  var handle = document.createElement('button');
  handle.className = 'toc-handle';
  handle.type = 'button';
  handle.setAttribute('aria-label', isEn ? 'Toggle table of contents' : '打开或关闭目录');
  handle.setAttribute('aria-expanded', 'false');
  document.body.appendChild(handle);

  var setOpen = function (open) {
    document.body.classList.toggle('toc-open', open);
    handle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  handle.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('toc-open'));
  });
  toc.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('toc-open')) setOpen(false);
  });
  var timer = null;
  document.addEventListener('touchstart', function (e) {
    var x = e.touches[0].clientX;
    if (x > window.innerWidth - 28) {
      timer = setTimeout(function () { setOpen(true); }, 450);
    }
  }, { passive: true });
  ['touchend', 'touchmove'].forEach(function (ev) {
    document.addEventListener(ev, function () { clearTimeout(timer); }, { passive: true });
  });
  document.addEventListener('click', function (e) {
    if (document.body.classList.contains('toc-open') &&
        !e.target.closest('.article-toc') && !e.target.closest('.toc-handle')) {
      setOpen(false);
    }
  });
})();

// Works page: sync active recent sidebar item with URL hash
(function () {
  if (!location.pathname.endsWith('works.html')) return;
  var syncHash = function () {
    var h = location.hash || '#dsh-jupyter';
    document.querySelectorAll('.sidebar-recent a[href^="#"]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === h);
    });
  };
  window.addEventListener('hashchange', syncHash);
  syncHash();
})();
