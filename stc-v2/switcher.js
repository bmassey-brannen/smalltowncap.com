/* Small Town Capital — Design System v2.0 Colorway Switcher (zero innerHTML, zero deps) */
(function () {
  const THEMES = [
    "Burke", "Signal", "Press", "Blueprint", "Mulberry", "Night", "Canopy", "Graphite",
    "Harbor dawn / Light", "Harbor dawn / Dark",
    "Moss light / Light", "Moss light / Dark",
    "Yuzu grove / Light", "Yuzu grove / Dark",
    "Aurora field / Light", "Aurora field / Dark",
    "Sage horizon / Light", "Sage horizon / Dark",
    "Kelp forest / Light", "Kelp forest / Dark",
    "Low tide / Light", "Low tide / Dark",
    "Fuji morning / Light", "Fuji morning / Dark",
    "Snow country / Light", "Snow country / Dark",
    "Lantern dusk / Light", "Lantern dusk / Dark",
    "Tottori dunes / Light", "Tottori dunes / Dark",
    "Autumn ridge / Light", "Autumn ridge / Dark",
    "Persimmon haze / Light", "Persimmon haze / Dark",
    "Plum ember / Light", "Plum ember / Dark",
    "Shrine gate / Light", "Shrine gate / Dark",
    "Red horizon / Light", "Red horizon / Dark"
  ];

  function initSwitcher(opts) {
    const page = document.documentElement;
    const storageKey = (opts && opts.storageKey) || ("stc-theme:" + location.pathname);
    const defaultTheme = (opts && opts.defaultTheme) || page.dataset.theme || "Moss light / Light";
    const defaultStrength = (opts && opts.defaultStrength != null) ? opts.defaultStrength : 0.52;
    const labelText = (opts && opts.label) || "STC Design Kit v2.0";

    const params = new URLSearchParams(location.search);
    const urlTheme = params.get("theme");
    const savedTheme = (() => { try { return localStorage.getItem(storageKey); } catch (_) { return null; } })();
    let current = THEMES.includes(urlTheme) ? urlTheme : (THEMES.includes(savedTheme) ? savedTheme : defaultTheme);
    if (!THEMES.includes(current)) current = THEMES[0];

    let strength = params.has("strength") ? Math.max(0, Math.min(1, parseFloat(params.get("strength")) || defaultStrength)) : defaultStrength;

    let bar = document.querySelector(".stc-theme-bar");
    if (!bar) {
      bar = document.createElement("aside");
      bar.className = "stc-theme-bar no-print";
      bar.setAttribute("aria-label", "Colorway and texture switcher");
      const inner = document.createElement("div");
      inner.className = "stc-theme-bar-inner";

      const left = document.createElement("div");
      left.className = "stc-theme-controls";

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.id = "stcPrevTheme";
      prevBtn.setAttribute("aria-label", "Previous colorway");
      prevBtn.textContent = "\u2190";

      const select = document.createElement("select");
      select.id = "stcPalette";
      select.setAttribute("aria-label", "Colorway");
      THEMES.forEach((name) => select.add(new Option(name, name)));

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.id = "stcNextTheme";
      nextBtn.setAttribute("aria-label", "Next colorway");
      nextBtn.textContent = "\u2192";

      const slider = document.createElement("input");
      slider.type = "range";
      slider.id = "stcStrength";
      slider.min = "0";
      slider.max = "1";
      slider.step = "0.05";
      slider.value = String(strength);
      slider.setAttribute("aria-label", "Texture strength");

      const readout = document.createElement("span");
      readout.id = "stcStrengthVal";
      readout.className = "stc-theme-hint";

      left.append(prevBtn, select, nextBtn, slider, readout);

      const right = document.createElement("span");
      right.className = "stc-theme-hint";
      right.textContent = labelText + " \u00b7 keys: [ / ]";

      inner.append(left, right);
      bar.append(inner);
      document.body.append(bar);
    }

    const select = document.getElementById("stcPalette");
    const prevBtn = document.getElementById("stcPrevTheme");
    const nextBtn = document.getElementById("stcNextTheme");
    const slider = document.getElementById("stcStrength");
    const readout = document.getElementById("stcStrengthVal");

    function apply(themeName, sVal, syncUrl) {
      current = THEMES.includes(themeName) ? themeName : THEMES[0];
      strength = Math.max(0, Math.min(1, Number(sVal)));
      page.dataset.theme = current;
      page.style.setProperty("--strength", strength.toFixed(2));
      if (select) select.value = current;
      if (slider) slider.value = strength.toFixed(2);
      if (readout) readout.textContent = strength.toFixed(2);
      document.querySelectorAll("[data-stc-theme-name]").forEach((el) => {
        el.textContent = current;
      });
      try { localStorage.setItem(storageKey, current); } catch (_) {}
      if (syncUrl && history && history.replaceState) {
        const u = new URL(location.href);
        u.searchParams.set("theme", current);
        history.replaceState(null, "", u.toString());
      }
    }

    function step(delta) {
      const idx = THEMES.indexOf(current);
      const next = THEMES[(idx + delta + THEMES.length) % THEMES.length];
      apply(next, strength, true);
    }

    if (select) select.addEventListener("change", () => apply(select.value, strength, true));
    if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => step(1));
    if (slider) slider.addEventListener("input", () => apply(current, slider.value, false));

    document.addEventListener("keydown", (ev) => {
      const tag = (ev.target && ev.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "[") step(-1);
      if (ev.key === "]") step(1);
    });

    apply(current, strength, false);
  }

  window.STCSwitcher = { THEMES: THEMES, init: initSwitcher };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      if (!document.documentElement.hasAttribute("data-stc-no-auto-switcher")) initSwitcher();
    });
  } else {
    if (!document.documentElement.hasAttribute("data-stc-no-auto-switcher")) initSwitcher();
  }
})();
