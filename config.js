/* =====================================================================
   Skyline Communications demo portal – EDIT THIS FILE to re-skin / re-script
   ===================================================================== */
window.CONFIG = {
  /* ---- Brand ----------------------------------------------------------
     Logo: the page tries each source in order and falls back to a text
     wordmark. Drop your own copy at assets/logo.png for offline safety. */
  logoSources: [
    "assets/logo.png",
    "https://static.spiralup.co/customer-logos/spiral_demo_7/logo-f6df6b9b5338413f982ccffc8bce6cde.png"
  ],

  /* Colours (match these to the Spiral "Skyline Comms" tenant / logo) */
  theme: {
    primary:      "#0A1448",  // logo wordmark navy – hero, primary buttons
    primaryLight: "#0E2C7A",  // hero gradient mid
    accent:       "#0A8BF0",  // logo arch blue – links, active tab, highlights
    accent2:      "#14D2F8",  // logo arch cyan – data ring, promo gradient
    bg:           "#F2F8FD",  // page background (logo sky tint)
    surface:      "#FFFFFF",  // cards
    text:         "#0F172A",
    muted:        "#64748B"
  },

  /* ---- Demo customer ---------------------------------------------- */
  customer: {
    firstName: "Alex",
    lastName:  "Morgan",
    email:     "alex.morgan@example.com",
    account:   "#SKY-4471-2093",
    plan:      "Unlimited Plus"
  },

  /* ---- Mock AXO chat (for screenshots) -----------------------------
     from: "bot" | "user" | "system"; optional chips:[...] or card:{...} */
  chatScript: [
    { from: "system", text: "Today 9:41 AM" },
    { from: "bot",  text: "Hi Alex 👋 I'm Sky, Skyline's virtual assistant. I can see you're signed in on account SKY-4471. How can I help today?" },
    { from: "user", text: "My bill is higher than usual this month" },
    { from: "bot",  text: "I checked your October statement. It's $12.15 higher because your 10 GB data boost on Sep 22 was billed this cycle." ,
      card: { title: "October vs September", rows: [["Data boost 10 GB", "+$10.00"], ["Taxes & fees", "+$2.15"], ["Difference", "+$12.15"]] } },
    { from: "bot",  text: "You've used 68% of your data with 9 days left. Want me to switch you to Unlimited Max so this doesn't happen again? It's $15/mo more, and I can waive this month's boost charge.",
      chips: ["Yes, upgrade me", "Just waive the charge", "Talk to an agent"] },
    { from: "user", text: "Yes, upgrade me" },
    { from: "bot",  text: "Done ✅ You're on Unlimited Max from today, and a $10.00 credit will show on your next bill. Anything else?",
      chips: ["Set up AutoPay", "No, that's all"] }
  ],

  /* ---- Optional: real UJET Web SDK -----------------------------------
     Leave enabled:false to keep the mock chat. When true, app.js loads
     sdkUrl and calls initUjet() – adjust that function to your tenant's
     Web SDK snippet (Admin > Settings > Developer). */
  ujet: {
    enabled: false,
    sdkUrl:  "",           // e.g. the loader URL from your tenant's Web SDK snippet
    companyId: "",
    host: "",              // e.g. https://<tenant>.ujet.co
    initUjet: function (cfg) {
      // Paste your tenant's Web SDK init code here, e.g.:
      // const ujet = new UJET({ companyId: cfg.companyId, host: cfg.host });
      // window.__ujet = ujet;
    }
  }
};
