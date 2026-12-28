(function () {
  const STORAGE_KEY = "aruncodes-theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-arun-theme", theme);

    const button = document.getElementById("arun-theme-toggle");

    if (button) {
      const isDark = theme === "dark";
      button.innerHTML = isDark ? "☀️" : "🌙";
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      button.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function initialiseThemeToggle() {
    const savedTheme = localStorage.getItem(STORAGE_KEY) || "dark";
    applyTheme(savedTheme);

    const navigation = document.querySelector(
      ".greedy-nav .visible-links"
    );

    if (!navigation || document.getElementById("arun-theme-toggle")) {
      return;
    }

    const listItem = document.createElement("li");
    const button = document.createElement("button");

    button.id = "arun-theme-toggle";
    button.type = "button";
    button.className = "arun-theme-toggle";

    button.addEventListener("click", function () {
      const currentTheme =
        document.documentElement.getAttribute("data-arun-theme") || "dark";

      const nextTheme = currentTheme === "dark" ? "light" : "dark";

      localStorage.setItem(STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    });

    listItem.appendChild(button);
    navigation.appendChild(listItem);

    applyTheme(savedTheme);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseThemeToggle);
  } else {
    initialiseThemeToggle();
  }
})();
