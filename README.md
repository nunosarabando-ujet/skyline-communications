# Skyline Communications – Customer Portal (UJET AXO demo)

Static, mobile-first mock portal for the fictional **Skyline Communications** (the Spiral "Skyline Comms" demo tenant).
No build step – plain HTML/CSS/JS, ready for GitHub Pages.

## Publish on GitHub Pages
1. Create a repo (e.g. `skyline-portal`) and upload **all files in this folder** (keep `assets/` and `.nojekyll`).
2. Repo **Settings → Pages → Source: Deploy from a branch → `main` / root**.
3. Open `https://<your-user>.github.io/skyline-portal/`.

## Screens (hash routes)
| Route | Screen |
|---|---|
| `#home` | Greeting, data-usage ring, bill alert, quick actions, devices, promo |
| `#plans` | Plan comparison + add-ons |
| `#billing` | Amount due, statement breakdown, history |
| `#support` | Search, service alert, contact options (chat / call / callback), topics |
| `#account` | Profile & settings |

### Sub-pages (fake data, defined in `pages.js`)
Pay bill → confirmation · AutoPay · Statements (Oct/Sep/Aug) · Add data → confirmation · Upgrade to Unlimited Max → confirmation ·
Switch to Essentials · International Pass · Device Protection+ · Fiber 2 Gig offer → install booked · Device details (iPhone, Watch, Home Internet) ·
Lost/stolen · Outage detail · Help articles (bill, eSIM, slow internet, roaming, order tracking) · Notifications (bell) ·
Personal details · Payment methods · Lines & devices · Notification settings · Privacy & security · Signed out.
Each is a hash route (e.g. `#pay`, `#device-iphone`) so you can deep-link straight to a screen. Add or edit pages in `pages.js`.

## Mobile screenshots for Contentful (iPhone)
1. Open the URL in Safari → Share → **Add to Home Screen**.
2. Launch from the home-screen icon – it opens full-screen with no Safari bars, so screenshots look like a native app.
3. Navigate with the bottom tab bar.

## Customise (edit `config.js` only)
- `theme` – brand colours (CSS variables). Match to the Spiral Skyline logo/tenant.
- `logoSources` – tried in order; put a local copy at `assets/logo.png` for reliability. Falls back to a text wordmark.
- `customer` – demo persona (name, account, plan).

## Chat / UJET Web SDK
The page ships with **no chat widget** – inject the UJET Web SDK with your Tampermonkey script.
Optional hooks your script can bind to: elements with `data-ujet-launch="chat" | "voice" | "callback"`
(the three contact cards on **Support**), and `document.body.dataset.view` gives the current screen.

_Demo only – Skyline Communications is a fictional company._
