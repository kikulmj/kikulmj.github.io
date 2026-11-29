(() => {
  const root = document.documentElement;
  const languageButton = document.querySelector(".language-button");
  const themeButton = document.querySelector(".theme-button");

  const applyLanguage = (language) => {
    const isEnglish = language === "en";
    root.dataset.lang = language;
    root.lang = isEnglish ? "en" : "zh-CN";
    document.title = isEnglish ? document.body.dataset.titleEn : document.body.dataset.titleZh;
    languageButton.setAttribute("aria-label", isEnglish ? "切换到中文" : "Switch to English");
    themeButton.setAttribute("aria-label", isEnglish ? "Toggle color theme" : "切换深浅色");
  };

  const storedLanguage = localStorage.getItem("kiku-lang");
  applyLanguage(storedLanguage === "en" ? "en" : "zh");

  languageButton.addEventListener("click", () => {
    const nextLanguage = root.dataset.lang === "zh" ? "en" : "zh";
    applyLanguage(nextLanguage);
    localStorage.setItem("kiku-lang", nextLanguage);
  });

  themeButton.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("kiku-theme", nextTheme);
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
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
})();
