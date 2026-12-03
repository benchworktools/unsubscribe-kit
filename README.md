# The Unsubscribe Kit — 5 Offline, Zero-Paywall Browser Tools

**Live Suite (Free Forever, Zero Logins, Works in Airplane Mode):** https://free.actpack.workers.dev/

Built by **[Benchwork Tools](https://benchworktools.github.io/)** — *Free Your World from Monthly Traps.*

Every everyday utility people get ambushed with `$15–$35/mo` subscriptions for — rebuilt as pure, self-hosted static HTML/JS/CSS that runs 100% inside your own browser tab and works with your Wi-Fi turned off.

---

## Browser-Enforced Zero-Upload Privacy (`connect-src 'none'`)

You don't have to trust a marketing privacy policy. Every route in `public/_headers` ships with a strict browser-enforced Content Security Policy:

```text
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; worker-src 'self' blob:; connect-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'none';
Referrer-Policy: no-referrer
X-Frame-Options: DENY
```

- **Zero external CDNs:** `pdf-lib`, `pdf.js`, and `qrcode-generator` are vendored locally in `public/vendor/`.
- **Zero servers, zero analytics, zero cookies, zero accounts:** Even if a bug tried to `fetch()` or submit a form, the browser itself blocks it.
- **Test it live:** Open any tool, turn on Airplane Mode (or open DevTools → Network), and use every export button.

---

## The 5 Tools Included

| # | Tool | Live Route | What It Replaces |
| :--- | :--- | :--- | :--- |
| **01** | **Zero-Trap ATS Resume Builder** | `/resume/` | Download-ambush resume sites (`~$25/mo`). Clean selectable vector PDFs via `pdf-lib`, 1-click **Fit-to-1-Page**, Live **ATS Plain-Text X-Ray**, and local JSON backup. |
| **02** | **Offline PDF Filler, Signer & Permanent Redactor** | `/pdf/` | Cloud PDF upload & sign subscriptions (`~$20/mo`). Smooth mouse/touch signature pad + **True 2× Pixel-Burn Redaction** (flattens redacted pages to high-DPI bitmaps, stripping underlying text streams & metadata) + automated post-export `pdf.js` `getTextContent()` **Leak Check** verifying `0 selectable characters recoverable`. Includes a built-in fake Sample Tax Form to test in 3 seconds. |
| **03** | **No-Watermark Invoice & Estimate Studio** | `/invoice/` | Self-employed invoicing subscriptions (`~$20/mo`). 1-click **Estimate ↔ Invoice** flip, embedded **Scan-to-Pay QR**, auto-incrementing invoice numbers, local business/client/logo memory, clean vector PDF export. |
| **04** | **Never-Expiring Static QR & Print Card Studio** | `/qr/` | "Free trial" redirect QR ransom traps (`~$20/mo`). Direct static payloads (URL, Wi-Fi `WIFI:T:WPA;...`, Email, Phone, Text), **Raw Payload Inspector**, live **WCAG Camera Contrast Grader**, Vector SVG, 1200px PNG, and 1-up / 4-up / 10-up Print-Ready PDF sheets. |
| **05** | **Offline Bank-CSV Subscription & Fee Hunter** | `/subscriptions/` | Third-party bank-login trackers (`~$12/mo`). Drop exported bank/card CSVs (auto-normalizes flipped debit/credit signs, skips `"Pending"` rows & multi-line preamble headers), flags zombie recurring charges, sneaky price hikes, and bank/ATM fees, and exports a 1-click Cancel Checklist CSV. |

---

## Honest Limitations

- **Very large PDFs (200+ scanned pages):** Rasterizing redacted pages at 2× DPI runs in browser RAM and can hit tab memory ceilings on low-RAM devices.
- **Regional credit-union CSVs:** Auto-detection covers common US card/checking formats, though unusual custom CSV headers may require column inspection.
- **Local persistence:** Form drafts live strictly in `localStorage` on your device — clearing browser site data clears saved drafts (use JSON backup where provided).

---

## Run Locally or Self-Host in 10 Seconds

```bash
# Run locally with any static file server (zero build step)
npx serve public

# Or deploy static assets to Cloudflare Workers Static Assets ($0/mo, 0 Worker invocations)
cf deploy ./public
```

---

## License

[MIT](./LICENSE) — Fork it, audit it, self-host it, or open an issue to vote on **Tool #6**.
