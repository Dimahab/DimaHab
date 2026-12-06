(() => {
  for (const link of document.querySelectorAll("[data-transition]")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      if (document.querySelector(".transition-overlay")) return;
      link.classList.add("transition-origin");
      const overlay = document.createElement("div");
      overlay.className = "transition-overlay";
      overlay.setAttribute("role","status");
      overlay.innerHTML = '<div class="transition-orbit"><img src="images/runner.svg" alt=""><span class="transition-check">✓</span></div><p>Подбор парков</p>';
      document.body.append(overlay);
      setTimeout(() => location.assign(link.href), 950);
    });
  }
})();
