document.addEventListener("DOMContentLoaded", function () {
  const bar = document.createElement("div");
  bar.id = "reading-progress";
  document.body.appendChild(bar);

  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    bar.style.width = progress + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
});
