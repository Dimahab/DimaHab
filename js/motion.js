function revealCards(cards) {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("feed-enter");
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  for (const card of cards) observer.observe(card);
}

document.addEventListener("click", event => {
  const card = event.target.closest(".place-card");
  if (!card || event.target.closest("a,button,input,select,textarea,summary") || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = card.querySelector(".feed-link");
  if (link) location.assign(link.href);
});
