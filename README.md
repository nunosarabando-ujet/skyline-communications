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
| `#chat` | Mock AXO virtual-agent conversation ("Sky") – great for screenshots |
| `#account` | Profile & settings |

## Mobile screenshots for Contentful (iPhone)
1. Open the URL in Safari → Share → **Add to Home Screen**.
2. Launch from the home-screen icon – it opens full-screen with no Safari bars, so screenshots look like a native app.
3. Navigate with the bottom tab bar; open **Support → Chat with Sky** for the AXO conversation.

## Customise (edit `config.js` only)
- `theme` – brand colours (CSS variables). Match to the Spiral Skyline logo/tenant.
- `logoSources` – tried in order; put a local copy at `assets/logo.png` for reliability. Falls back to a text wordmark.
- `customer` – demo persona (name, account, plan).
- `chatScript` – the scripted AXO conversation (bot/user/system messages, chips, summary cards).
- `ujet` – set `enabled: true` and paste your tenant's Web SDK init into `initUjet()` to swap the mock chat for the real UJET Web SDK.

_Demo only – Skyline Communications is a fictional company._
