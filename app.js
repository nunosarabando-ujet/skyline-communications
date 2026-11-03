(function () {
  const C = window.CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Theme ---------- */
  const t = C.theme || {};
  const map = { primary: "--primary", primaryLight: "--primary-2", accent: "--accent", accent2: "--accent-2",
                bg: "--bg", surface: "--surface", text: "--text", muted: "--muted" };
  Object.entries(map).forEach(([k, v]) => t[k] && document.documentElement.style.setProperty(v, t[k]));
  

  /* ---------- Logo with fallbacks ---------- */
  const sources = (C.logoSources || []).slice();
  $$("[data-logo]").forEach((img) => {
    const fallback = img.nextElementSibling;
    let i = 0;
    const next = () => {
      if (i < sources.length) { img.src = sources[i++]; }
      else { img.hidden = true; if (fallback) fallback.hidden = false; }
    };
    img.addEventListener("error", next);
    next();
  });

  /* ---------- Customer data ---------- */
  const cu = C.customer || {};
  const set = (sel, val) => val && $$(sel).forEach((el) => (el.textContent = val));
  set("[data-first-name]", cu.firstName);
  set("[data-full-name]", [cu.firstName, cu.lastName].filter(Boolean).join(" "));
  set("[data-email]", cu.email);
  set("[data-account]", cu.account);
  set("[data-plan]", cu.plan);
  set("[data-initials]", ((cu.firstName || "")[0] || "") + ((cu.lastName || "")[0] || ""));
  const h = new Date().getHours();
  set("[data-greeting]", h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");

  /* ---------- Router ---------- */
  function route() {
    const name = (location.hash || "#home").slice(1) || "home";
    const page = (window.PAGES || {})[name];
    let view, tab;
    if (page) {
      view = "sub"; tab = page.tab;
      $("#sub-title").textContent = page.title;
      $("#sub-back").setAttribute("href", "#" + (page.back || page.tab || "home"));
      $("#sub-body").innerHTML = page.html;
    } else {
      view = $(`section[data-view="${name}"]`) ? name : "home"; tab = view;
    }
    $$("section[data-view]").forEach((v) => (v.hidden = v.dataset.view !== view));
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === tab));
    document.body.dataset.view = view;
    document.body.dataset.page = name;
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  /* Segmented control (cosmetic) */
  $$(".segmented").forEach((seg) => seg.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    $$("button", seg).forEach((b) => b.classList.toggle("active", b === e.target));
  }));

  route();
})();
