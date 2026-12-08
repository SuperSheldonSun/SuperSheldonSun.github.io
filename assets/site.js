(function () {
  var root = document.documentElement;
  var languageButton = document.getElementById("language-toggle");
  var themeButton = document.getElementById("theme-toggle");

  // 应用语言：改页面属性、标签页标题，并通知文章里的脚本
  function applyLanguage(language) {
    root.setAttribute("data-lang", language);
    if (language === "en") {
      root.lang = "en";
    } else {
      root.lang = "zh-Hans";
    }

    var titles = window.PAGE_TITLES;
    if (titles && titles.zh && titles.en) {
      var currentTitle = document.title;
      var oldTitle = language === "en" ? titles.zh : titles.en;
      var newTitle = titles[language];
      document.title = currentTitle.replace(oldTitle, newTitle);
    }

    var changeEvent = new CustomEvent("site:language", { detail: language });
    document.dispatchEvent(changeEvent);
  }

  // 打开页面时按保存的语言设置一次标题
  applyLanguage(root.getAttribute("data-lang"));

  // 点击语言按钮
  if (languageButton) {
    languageButton.addEventListener("click", function () {
      var currentLanguage = root.getAttribute("data-lang");
      var nextLanguage = currentLanguage === "en" ? "zh" : "en";
      try {
        localStorage.setItem("site-language", nextLanguage);
      } catch (error) {}
      applyLanguage(nextLanguage);
    });
  }

  // 点击明暗按钮
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var currentTheme = root.getAttribute("data-theme");
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem("site-theme", nextTheme);
      } catch (error) {}
    });
  }
})();
