/* =====================================================================
   Sub-pages (fake demo data). Each key is a hash route: #pay, #device-iphone …
   tab  = which bottom-tab stays highlighted
   back = where the ‹ back arrow goes
   ===================================================================== */
(function () {
  const row = (l, r, cls = "") => `<div class="row ${cls}"><div class="grow">${l}</div><span>${r}</span></div>`;
  const kv = (l, r) => `<div class="row"><div class="grow muted">${l}</div><span class="strong">${r}</span></div>`;
  const link = (href, l, sub = "", right = '<span class="chev">›</span>') =>
    `<a href="#${href}" class="row link"><div class="grow"><p class="strong">${l}</p>${sub ? `<p class="small muted">${sub}</p>` : ""}</div>${right}</a>`;
  const toggle = (l, sub, on) =>
    `<label class="row"><div class="grow"><p class="strong">${l}</p><p class="small muted">${sub}</p></div><input type="checkbox" class="switch" ${on ? "checked" : ""}></label>`;
  const radio = (name, l, sub, right, on) =>
    `<label class="option"><input type="radio" name="${name}" ${on ? "checked" : ""}><span class="grow"><span class="strong">${l}</span><span class="small muted">${sub}</span></span><span class="strong">${right}</span></label>`;
  const success = (title, text, rows, primary, secondary) => `
    <div class="success"><div class="tick">✓</div><h2>${title}</h2><p class="muted">${text}</p></div>
    <div class="card list">${rows}</div>
    <div class="stack">${primary}${secondary || ""}</div>`;
  const article = (intro, steps, tip) => `
    <p class="lead">${intro}</p>
    <div class="card"><ol class="steps">${steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>
    ${tip ? `<p class="small hint">💡 ${tip}</p>` : ""}
    <div class="card helpful"><span class="strong">Was this helpful?</span><span><button class="btn btn-outline btn-sm">👍 Yes</button> <button class="btn btn-outline btn-sm">👎 No</button></span></div>
    <h2 class="section-title">Still need help?</h2>
    <div class="card list">${link("support", "Contact us", "Chat, call or schedule a callback")}</div>`;
  const statement = (month, paid, total, items) => `
    <div class="card bill-hero"><p class="label">${month} statement</p><p class="big">${total}</p><p class="small muted">${paid}</p></div>
    <h2 class="section-title">Charges</h2>
    <div class="card list">${items.map((i) => row(i[0], i[1], i[2] || "")).join("")}${row("Total", total, "total")}</div>
    <div class="stack"><button class="btn btn-outline btn-block">⬇ Download PDF</button></div>`;

  window.PAGES = {
    /* ---------------- Billing ---------------- */
    "pay": { tab: "billing", back: "billing", title: "Pay bill", html: `
      <div class="card bill-hero"><p class="label">Amount due</p><p class="big">$84.97</p><p class="small muted">Due Nov 14, 2026</p></div>
      <h2 class="section-title">Amount</h2>
      <div class="options">
        ${radio("amt", "Full balance", "Pay statement in full", "$84.97", true)}
        ${radio("amt", "Other amount", "Minimum $20.00", "—", false)}
      </div>
      <h2 class="section-title">Pay with</h2>
      <div class="options">
        ${radio("pm", "Visa •••• 4242", "Expires 08/28", "💳", true)}
        ${radio("pm", "Apple Pay", "iPhone 17 Pro", "", false)}
        ${radio("pm", "Bank account •••• 6190", "Chase checking", "🏦", false)}
      </div>
      <label class="row-check"><input type="checkbox" checked> Turn on AutoPay and save $5/mo</label>
      <div class="stack"><a href="#pay-success" class="btn btn-primary btn-block">Pay $84.97</a></div>` },

    "pay-success": { tab: "billing", back: "home", title: "Payment confirmed", html: success(
      "Payment received", "Thanks, Alex. A receipt has been sent to alex.morgan@example.com.",
      kv("Amount", "$84.97") + kv("Paid with", "Visa •••• 4242") + kv("Confirmation", "SKY-PMT-883104") + kv("Date", "Nov 2, 2026") + kv("AutoPay", "On · next charge Dec 14"),
      `<a href="#home" class="btn btn-primary btn-block">Back to home</a>`, `<a href="#billing" class="btn btn-outline btn-block">View billing</a>`) },

    "autopay": { tab: "billing", back: "billing", title: "AutoPay", html: `
      <div class="card banner-accent"><p class="strong">Save $5/line every month</p><p class="small">That's $120 a year on your 2 lines.</p></div>
      <h2 class="section-title">Charge on</h2>
      <div class="options">
        ${radio("day", "Due date", "14th of each month", "", true)}
        ${radio("day", "2 days before due date", "12th of each month", "", false)}
      </div>
      <h2 class="section-title">Payment method</h2>
      <div class="options">${radio("ap", "Visa •••• 4242", "Expires 08/28", "💳", true)}${radio("ap", "Bank account •••• 6190", "Chase checking", "🏦", false)}</div>
      <p class="small muted terms">By turning on AutoPay you authorise Skyline Communications to charge the selected method monthly. Cancel anytime.</p>
      <div class="stack"><a href="#autopay-success" class="btn btn-primary btn-block">Turn on AutoPay</a></div>` },

    "autopay-success": { tab: "billing", back: "billing", title: "AutoPay", html: success(
      "AutoPay is on", "Your $10/mo discount starts with the December bill.",
      kv("First charge", "Dec 14, 2026") + kv("Method", "Visa •••• 4242") + kv("Monthly saving", "−$10.00"),
      `<a href="#billing" class="btn btn-primary btn-block">Done</a>`) },

    "statement-oct": { tab: "billing", back: "billing", title: "Statement", html: statement("October 2026", "Paid Oct 12 · Visa ••4242", "$84.97",
      [["Unlimited Plus (1 line)", "$65.00"], ["Smartwatch line", "$10.00"], ["iPhone 17 Pro installment 16/24", "$41.66"], ["Promo credit", "−$41.66", "credit-row"], ["Taxes & fees", "$9.97"]]) },
    "statement-sep": { tab: "billing", back: "billing", title: "Statement", html: statement("September 2026", "Paid Sep 13 · Visa ••4242", "$97.12",
      [["Unlimited Plus (1 line)", "$65.00"], ["Smartwatch line", "$10.00"], ["Data boost 10 GB (Sep 22)", "$10.00"], ["iPhone 17 Pro installment 15/24", "$41.66"], ["Promo credit", "−$41.66", "credit-row"], ["Taxes & fees", "$12.12"]]) },
    "statement-aug": { tab: "billing", back: "billing", title: "Statement", html: statement("August 2026", "Paid Aug 14 · Visa ••4242", "$84.97",
      [["Unlimited Plus (1 line)", "$65.00"], ["Smartwatch line", "$10.00"], ["iPhone 17 Pro installment 14/24", "$41.66"], ["Promo credit", "−$41.66", "credit-row"], ["Taxes & fees", "$9.97"]]) },

    /* ---------------- Plans ---------------- */
    "add-data": { tab: "plans", back: "plans", title: "Add data", html: `
      <div class="card"><p class="label muted small">This cycle</p><div class="bar"><span style="width:68%"></span></div><p class="small muted">34.2 GB of 50 GB used · resets Nov 11</p></div>
      <h2 class="section-title">Choose a boost</h2>
      <div class="options">
        ${radio("boost", "5 GB", "Expires at cycle end", "$6", false)}
        ${radio("boost", "10 GB", "Most popular", "$10", true)}
        ${radio("boost", "Unlimited day pass", "24 hours, no cap", "$5", false)}
      </div>
      <p class="small hint">💡 Adding data often? Unlimited Max is $15/mo more and never runs out.</p>
      <div class="stack"><a href="#add-data-success" class="btn btn-primary btn-block">Add 10 GB · $10</a><a href="#plan-max" class="btn btn-outline btn-block">Compare Unlimited Max</a></div>` },

    "add-data-success": { tab: "plans", back: "home", title: "Data added", html: success(
      "10 GB added", "Available now on (415) 555‑0142.",
      kv("New allowance", "60 GB") + kv("Remaining", "25.8 GB") + kv("Charge", "$10.00 on next bill"),
      `<a href="#home" class="btn btn-primary btn-block">Back to home</a>`) },

    "plan-max": { tab: "plans", back: "plans", title: "Unlimited Max", html: `
      <div class="card"><span class="badge badge-accent">Best value</span><p class="plan-name">Unlimited Max</p><p class="price">$80<span>/mo</span></p>
      <ul class="checks"><li>Truly unlimited 5G data</li><li>50 GB hotspot</li><li>4K UHD streaming</li><li>Data &amp; texts in 215+ countries</li><li>Netflix Standard included</li></ul></div>
      <h2 class="section-title">What changes</h2>
      <div class="card list">${row("Current: Unlimited Plus", "$65.00")}${row("New: Unlimited Max", "$80.00")}${row("Difference", "+$15.00/mo", "total")}</div>
      <h2 class="section-title">Start</h2>
      <div class="options">${radio("st", "Today", "Prorated $12.50 on next bill", "", true)}${radio("st", "Next cycle", "From Nov 11", "", false)}</div>
      <div class="stack"><a href="#plan-max-success" class="btn btn-accent btn-block">Confirm upgrade</a></div>` },

    "plan-max-success": { tab: "plans", back: "home", title: "Plan updated", html: success(
      "You're on Unlimited Max", "Enjoy unlimited 5G data – no more boosts needed.",
      kv("Effective", "Today, Nov 2") + kv("New monthly price", "$80.00") + kv("Prorated charge", "$12.50") + kv("Order #", "SKY-CHG-55120"),
      `<a href="#home" class="btn btn-primary btn-block">Back to home</a>`) },

    "plan-essentials": { tab: "plans", back: "plans", title: "Essentials", html: `
      <div class="card"><p class="plan-name">Essentials</p><p class="price">$45<span>/mo</span></p>
      <ul class="checks"><li>15 GB premium data</li><li>Unlimited talk &amp; text</li><li>SD streaming</li></ul></div>
      <div class="card warn-card"><p class="strong">Heads up</p><p class="small">You've used 34.2 GB this cycle. On Essentials you'd have been slowed after 15 GB.</p></div>
      <h2 class="section-title">What changes</h2>
      <div class="card list">${row("Current: Unlimited Plus", "$65.00")}${row("New: Essentials", "$45.00")}${row("Difference", "−$20.00/mo", "total")}</div>
      <div class="stack"><a href="#plans" class="btn btn-outline btn-block">Keep Unlimited Plus</a><a href="#plans" class="btn btn-primary btn-block">Switch from next cycle</a></div>` },

    "addon-intl": { tab: "plans", back: "plans", title: "International Pass", html: `
      <p class="lead">Use your plan abroad like you're at home – data, calls and texts.</p>
      <div class="card list">${kv("Price", "$5 per day used")}${kv("Data", "Unlimited (5 GB high-speed/day)")}${kv("Calls", "Unlimited to US & local")}${kv("Countries", "215+")}</div>
      <h2 class="section-title">Upcoming trip?</h2>
      <div class="options">${radio("trip", "Portugal 🇵🇹", "Nov 20 – Nov 27 · 8 days", "$40", true)}${radio("trip", "Pay as I go", "Only charged on days used", "$5/day", false)}</div>
      <div class="stack"><a href="#plans" class="btn btn-primary btn-block">Add International Pass</a></div>` },

    "addon-protection": { tab: "plans", back: "plans", title: "Device Protection+", html: `
      <p class="lead">Coverage for loss, theft, cracked screens and more on your iPhone 17 Pro.</p>
      <div class="card list">${kv("Monthly", "$17.00")}${kv("Screen repair", "$29 deductible")}${kv("Loss / theft", "$249 deductible")}${kv("Replacement", "Next-day delivery")}</div>
      <div class="stack"><a href="#plans" class="btn btn-primary btn-block">Add protection</a></div>` },

    "offer-fiber": { tab: "plans", back: "home", title: "Fiber 2 Gig", html: `
      <div class="card banner-accent"><p class="eyebrow">Exclusive offer</p><p class="promo-title">Skyline Fiber 2 Gig</p><p class="small">Free installation + 3 months at $0, then $70/mo</p></div>
      <div class="card list">${kv("Download", "2,000 Mbps")}${kv("Upload", "2,000 Mbps")}${kv("Wi‑Fi", "Wi‑Fi 7 gateway included")}${kv("Contract", "None")}</div>
      <h2 class="section-title">Install address</h2>
      <div class="card"><p class="strong">1450 Mission St, Apt 12B</p><p class="small muted">San Francisco, CA 94107 · ✅ Fiber available</p></div>
      <h2 class="section-title">Pick an install slot</h2>
      <div class="options">${radio("slot", "Sat, Nov 7", "8:00 AM – 12:00 PM", "", true)}${radio("slot", "Mon, Nov 9", "1:00 PM – 5:00 PM", "", false)}${radio("slot", "Wed, Nov 11", "8:00 AM – 12:00 PM", "", false)}</div>
      <div class="stack"><a href="#offer-fiber-success" class="btn btn-accent btn-block">Book installation</a></div>` },

    "offer-fiber-success": { tab: "plans", back: "home", title: "Order placed", html: success(
      "Installation booked", "A technician will arrive Sat, Nov 7 between 8 AM and 12 PM.",
      kv("Order #", "SKY-FBR-20931") + kv("Plan", "Fiber 2 Gig") + kv("First 3 months", "$0.00") + kv("Then", "$70.00/mo"),
      `<a href="#home" class="btn btn-primary btn-block">Back to home</a>`) },

    /* ---------------- Devices ---------------- */
    "device-iphone": { tab: "home", back: "home", title: "iPhone 17 Pro", html: `
      <div class="card device-hero"><div class="device-emoji">📱</div><div><p class="strong">iPhone 17 Pro · 256 GB</p><p class="small muted">Cosmic Orange · (415) 555‑0142</p><span class="pill pill-ok">Active</span></div></div>
      <h2 class="section-title">Usage this cycle</h2>
      <div class="card"><div class="bar"><span style="width:68%"></span></div><p class="small muted">34.2 / 50 GB · Hotspot 2.1 / 15 GB · 412 min · 1,208 texts</p></div>
      <h2 class="section-title">Device payment</h2>
      <div class="card list">${kv("Installment", "17 of 24")}${kv("Monthly", "$41.66 (fully credited)")}${kv("Remaining balance", "$291.62")}${kv("Upgrade eligible", "May 2027")}</div>
      <h2 class="section-title">Manage</h2>
      <div class="card list">${link("help-esim", "Transfer eSIM", "Move this number to a new phone")}${link("addon-protection", "Device protection", "Not enrolled")}${link("lost-device", "Report lost or stolen", "Suspend line & block device")}</div>` },

    "device-watch": { tab: "home", back: "home", title: "Apple Watch", html: `
      <div class="card device-hero"><div class="device-emoji">⌚</div><div><p class="strong">Apple Watch Series 11 · 46 mm</p><p class="small muted">Cellular · (415) 555‑0187</p><span class="pill pill-ok">Active</span></div></div>
      <div class="card list">${kv("Line", "Smartwatch · $10/mo")}${kv("Paired with", "iPhone 17 Pro")}${kv("Data used", "1.4 GB")}${kv("NumberShare", "On")}</div>
      <div class="card list">${link("lost-device", "Report lost or stolen")}</div>` },

    "device-home": { tab: "home", back: "home", title: "Home Internet", html: `
      <div class="card device-hero"><div class="device-emoji">🏠</div><div><p class="strong">Skyline Home Internet 5G</p><p class="small muted">Gateway SK‑G3 · 1450 Mission St</p><span class="pill pill-warn">Outage nearby</span></div></div>
      <div class="card list">${kv("Status", "Degraded – 38 Mbps")}${kv("Normal speed", "~1 Gbps")}${kv("Connected devices", "14")}${kv("Signal", "Fair (−98 dBm)")}</div>
      <div class="stack"><a href="#outage" class="btn btn-primary btn-block">View outage details</a><a href="#help-internet" class="btn btn-outline btn-block">Run troubleshooter</a></div>` },

    "lost-device": { tab: "home", back: "device-iphone", title: "Lost or stolen", html: `
      <p class="lead">We'll suspend service so no one can use your line, and block the device on all US networks.</p>
      <div class="options">${radio("ls", "Lost", "I might still find it", "", true)}${radio("ls", "Stolen", "Block IMEI 35 409811 220734 6", "", false)}</div>
      <div class="card warn-card"><p class="small">Service is suspended immediately. You won't be charged for the line while suspended (up to 30 days).</p></div>
      <div class="stack"><a href="#device-iphone" class="btn btn-primary btn-block">Suspend line</a></div>` },

    /* ---------------- Support ---------------- */
    "outage": { tab: "support", back: "support", title: "Service alert", html: `
      <div class="card status"><span class="pill pill-warn">In progress</span><p class="strong">Home Internet degraded in 94107</p><p class="small muted">Started today 10:12 AM · ~1,200 customers affected</p></div>
      <h2 class="section-title">Updates</h2>
      <div class="card"><ul class="timeline">
        <li><b>1:45 PM</b> Engineers on site replacing fibre backhaul at Mission St node. ETA 3:30 PM.</li>
        <li><b>11:20 AM</b> Root cause identified: damaged fibre after street works.</li>
        <li><b>10:12 AM</b> Reduced speeds reported in SoMa / Mission.</li>
      </ul></div>
      <div class="card list">${toggle("Text me when it's fixed", "(415) 555‑0142", true)}</div>
      <div class="card banner-accent"><p class="strong">We'll credit you automatically</p><p class="small">A $5 outage credit will appear on your next bill.</p></div>` },

    "help-bill": { tab: "support", back: "support", title: "Why is my bill higher?", html: article(
      "Common reasons your bill may be higher than last month:",
      ["<b>One-time charges</b> – data boosts, international passes or device purchases.", "<b>Promo ended</b> – check if a promotional credit expired.", "<b>Partial-month charges</b> – adding a line or changing plans mid-cycle.", "<b>Taxes &amp; fees</b> – can vary with usage and location."],
      "Your September bill was $12.15 higher because of a 10 GB data boost on Sep 22.") },
    "help-esim": { tab: "support", back: "support", title: "Transfer eSIM", html: article(
      "Move your Skyline number to a new iPhone in a few minutes.",
      ["Keep both phones charged, on Wi‑Fi and near each other.", "On the new iPhone go to <b>Settings › Cellular › Add eSIM</b>.", "Choose <b>Transfer from nearby iPhone</b> and confirm on the old phone.", "Wait for the “Cellular plan activated” message, then restart."],
      "Your old phone will lose service as soon as the transfer completes.") },
    "help-internet": { tab: "support", back: "support", title: "Slow home internet", html: article(
      "There's a known outage near you (94107). If issues continue after it's resolved, try these steps:",
      ["Restart your SK‑G3 gateway (unplug for 30 seconds).", "Move the gateway near a window, away from metal objects.", "Check connected devices in the Skyline app and remove unknown ones.", "Run a speed test from a device on Wi‑Fi 6/7."],
      "We'll text you when the outage is fixed.") },
    "help-roaming": { tab: "support", back: "support", title: "Roaming options", html: article(
      "Unlimited Plus includes Canada &amp; Mexico. For other countries you can:",
      ["Add an <b>International Pass</b> – $5/day, only on days you use it.", "Use <b>Wi‑Fi Calling</b> for free calls back to the US.", "Upgrade to <b>Unlimited Max</b> for data in 215+ countries."],
      "Travelling to Portugal Nov 20? Add a pass before you go.") },
    "help-order": { tab: "support", back: "support", title: "Track order", html: `
      <div class="card"><p class="small muted">Order SKY-ORD-77812 · placed Oct 29</p><p class="strong">AirPods Pro 3 + MagSafe charger</p><span class="pill pill-ok">Out for delivery</span></div>
      <div class="card"><ul class="timeline">
        <li><b>Today 8:02 AM</b> Out for delivery – arriving by 7 PM</li>
        <li><b>Nov 1</b> Arrived at San Francisco facility</li>
        <li><b>Oct 30</b> Shipped via UPS · 1Z 999 AA1 0123 4567 84</li>
        <li><b>Oct 29</b> Order placed</li>
      </ul></div>
      <div class="card list">${link("support", "Start a return", "30-day return window")}</div>` },

    /* ---------------- Account ---------------- */
    "notifications": { tab: "home", back: "home", title: "Notifications", html: `
      <div class="card list notif">
        ${link("pay", "Your bill is ready", "$84.97 due Nov 14 · 2h ago", '<span class="unread"></span>')}
        ${link("outage", "Service alert in your area", "Home Internet degraded · 4h ago", '<span class="unread"></span>')}
        ${link("help-order", "Your order is out for delivery", "AirPods Pro 3 · Today")}
        ${link("add-data", "You've used 68% of your data", "9 days left in cycle · Yesterday")}
        ${link("offer-fiber", "Fiber 2 Gig is now available", "3 months free · Oct 30")}
      </div>` },
    "profile": { tab: "account", back: "account", title: "Personal details", html: `
      <div class="card list">${kv("Name", "Alex Morgan")}${kv("Email", "alex.morgan@example.com")}${kv("Mobile", "(415) 555‑0142")}${kv("Address", "1450 Mission St, Apt 12B, SF 94107")}${kv("Date of birth", "•• / •• / 1988")}${kv("Account PIN", "••••")}</div>
      <div class="stack"><button class="btn btn-outline btn-block">Edit details</button></div>` },
    "payment-methods": { tab: "account", back: "account", title: "Payment methods", html: `
      <div class="card list">${link("account", "Visa •••• 4242", "Expires 08/28 · Default", '<span class="pill pill-ok">Default</span>')}${link("account", "Chase checking •••• 6190", "Bank account")}${link("account", "Apple Pay", "iPhone 17 Pro")}</div>
      <div class="stack"><button class="btn btn-outline btn-block">+ Add payment method</button></div>` },
    "lines": { tab: "account", back: "account", title: "Lines & devices", html: `
      <div class="card list">${link("device-iphone", "(415) 555‑0142", "Alex · iPhone 17 Pro · Unlimited Plus")}${link("device-watch", "(415) 555‑0187", "Alex · Apple Watch · Smartwatch")}${link("device-home", "Home Internet", "Gateway SK‑G3 · 1450 Mission St")}</div>
      <div class="stack"><button class="btn btn-primary btn-block">+ Add a line</button></div>` },
    "notification-settings": { tab: "account", back: "account", title: "Notifications", html: `
      <div class="card list">${toggle("Bill reminders", "3 days before due date", true)}${toggle("Data usage alerts", "At 75% and 90%", true)}${toggle("Outage alerts", "Text + push", true)}${toggle("Order updates", "Push", true)}${toggle("Offers & news", "Email", false)}</div>` },
    "privacy": { tab: "account", back: "account", title: "Privacy & security", html: `
      <div class="card list">${toggle("Two-step verification", "Text to (415) 555‑0142", true)}${toggle("Face ID sign-in", "This device", true)}${toggle("SIM swap protection", "Block SIM changes without PIN", true)}${toggle("Personalised offers", "Use my usage to tailor offers", false)}</div>
      <div class="card list">${link("account", "Change password", "Last changed 4 months ago")}${link("account", "Download my data")}</div>` },
    "signed-out": { tab: "account", back: "home", title: "Signed out", html: success(
      "You've been signed out", "See you soon, Alex.", kv("Last sign-in", "Today 9:41 AM · iPhone"),
      `<a href="#home" class="btn btn-primary btn-block">Sign back in</a>`) }
  };
})();
