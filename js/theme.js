(() => {
  const defaults = {
    background:"#101610", card:"#1b231c", header:"#101610", accent:"#beff00",
    button:"#beff00", buttonText:"#101610", heading:"#f5f5f5", muted:"#b5bdb5",
    border:"#43513a", icon:"#beff00", decoration:"#beff00", glow:"#beff00"
  };
  window.siteThemeDefaults = defaults;
  function apply(theme = {}) {
    const colors = {...defaults};
    for (const key of Object.keys(defaults)) if (/^#[0-9a-f]{6}$/i.test(theme[key] || "")) colors[key] = theme[key];
    window.currentSiteTheme = colors;
    for (const [key,value] of Object.entries(colors)) document.documentElement.style.setProperty("--theme-"+key,value);
  }
  window.applySiteTheme = apply;
  apply();
  window.addEventListener("message", event => {
    if (event.origin !== location.origin || event.source !== window.parent || window.parent === window ||
        new URLSearchParams(location.search).get("themePreview") !== "1" || event.data?.type !== "theme-preview") return;
    apply(event.data.theme);
  });
})();
