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
  let lastView = "support";
  function route() {
    const name = (location.hash || "#home").slice(1) || "home";
    const view = $(`[data-view="${name}"]`) ? name : "home";
    if (view !== "chat") lastView = view;
    // Chat overlays the previous page (full-screen on mobile, floating panel on desktop)
    $$("[data-view]").forEach((v) => (v.hidden = !(v.dataset.view === view || (view === "chat" && v.dataset.view === lastView))));
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === view ||
      (view === "chat" && a.dataset.nav === "support")));
    document.body.dataset.view = view;
    if (view !== "chat") window.scrollTo(0, 0);
    if (view === "chat") renderChat();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Mock chat ---------- */
  let rendered = false;
  function bubble(m) {
    const wrap = document.createElement("div");
    wrap.className = "msg msg-" + m.from;
    if (m.from === "system") { wrap.textContent = m.text; return wrap; }
    const b = document.createElement("div");
    b.className = "bubble";
    b.textContent = m.text;
    wrap.appendChild(b);
    if (m.card) {
      const card = document.createElement("div");
      card.className = "chat-card";
      card.innerHTML = `<p class="strong">${m.card.title}</p>` +
        m.card.rows.map((r, i) => `<div class="cc-row${i === m.card.rows.length - 1 ? " cc-total" : ""}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("");
      wrap.appendChild(card);
    }
    if (m.chips) {
      const chips = document.createElement("div");
      chips.className = "chips";
      m.chips.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "chip"; btn.textContent = c;
        btn.onclick = () => addUser(c);
        chips.appendChild(btn);
      });
      wrap.appendChild(chips);
    }
    return wrap;
  }
  function renderChat() {
    if (rendered) return;
    rendered = true;
    const body = $("#chat-body");
    (C.chatScript || []).forEach((m) => body.appendChild(bubble(m)));
    body.scrollTop = body.scrollHeight;
  }
  function addUser(text) {
    const body = $("#chat-body");
    body.appendChild(bubble({ from: "user", text }));
    const typing = bubble({ from: "bot", text: "…" });
    typing.classList.add("typing");
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    setTimeout(() => {
      typing.remove();
      body.appendChild(bubble({ from: "bot", text: "Thanks! Connecting you with the right specialist – they'll have our full conversation so you won't need to repeat yourself." }));
      body.scrollTop = body.scrollHeight;
    }, 900);
  }
  $("#chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = $("#chat-text");
    if (inp.value.trim()) { addUser(inp.value.trim()); inp.value = ""; }
  });

  /* ---------- Optional real UJET Web SDK ---------- */
  const u = C.ujet || {};
  if (u.enabled && u.sdkUrl) {
    const s = document.createElement("script");
    s.src = u.sdkUrl;
    s.onload = () => { try { u.initUjet(u); } catch (err) { console.error("UJET init failed", err); } };
    document.head.appendChild(s);
    document.body.classList.add("ujet-live"); // hides mock FAB
  }

  /* Segmented control (cosmetic) */
  $$(".segmented").forEach((seg) => seg.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    $$("button", seg).forEach((b) => b.classList.toggle("active", b === e.target));
  }));

  route();
})();
