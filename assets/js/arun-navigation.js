(function () {
  function highlightNavigation() {
    const currentPath =
      window.location.pathname.replace(/\/+$/, "") || "/";

    document.querySelectorAll(".greedy-nav .visible-links a").forEach(function (link) {
      const linkPath =
        new URL(link.href).pathname.replace(/\/+$/, "") || "/";

      const active = linkPath === currentPath;

      link.classList.toggle("arun-nav-active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Keep ARUN CODES branding independent of active navigation
    document.querySelectorAll(".site-title").forEach(function (link) {
      link.classList.remove("arun-nav-active");
      link.removeAttribute("aria-current");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", highlightNavigation);
  } else {
    highlightNavigation();
  }
})();
