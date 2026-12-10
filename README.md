# Kaleido Architects — website redesign

React + Vite + Tailwind CSS v4 single-page site with a working consultation enquiry system.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

In development the enquiry form posts to a stand-in endpoint built into `vite.config.js`,
which saves submissions to `.dev-enquiries.jsonl` so the whole flow can be tested.

## Build & deploy (standard PHP hosting, e.g. cPanel)

```bash
npm run build
```

Upload **everything inside `dist/`** to the site's web root (`public_html`). It contains:

- the static site (HTML, JS, CSS, fonts, WebP images)
- `.htaccess` — HTTPS redirect, clean URLs (`/privacy-policy`, `/terms`), caching
- `api/enquiry.php` — the enquiry handler

### Enquiry handler (`public/api/enquiry.php`)

- Validates every field server-side (same rules as the browser).
- Spam protection: hidden honeypot field, minimum fill time, 5 enquiries/hour per IP, same-origin check.
- Saves each enquiry to `api/data/enquiries.csv` (folder is blocked from the web by `.htaccess`).
- Emails each enquiry to `designs@kaleidoarchitects.com`, with Reply-To set to the client.

Before launch, edit the constants at the top of the file:
`RECIPIENT`, and `FROM_ADDRESS` (must be a mailbox on the hosting domain or mail may be rejected).
Send one real test enquiry after deploying and confirm the email arrives.

**No PHP hosting?** Set `VITE_ENQUIRY_ENDPOINT` in a `.env` file (see `.env.example`) to a form
service endpoint that accepts JSON (Formspree, Web3Forms…), then rebuild.

## Motion

Scroll effects live in [`src/motion/engine.js`](src/motion/engine.js): Lenis smooth scrolling driving
GSAP ScrollTrigger. Add effects to any element with data attributes: `data-split` (masked heading lines),
`data-words` (word-by-word fill), `data-parallax="8"` (drift inside a clipping parent),
`data-stagger` (children cascade in) and `data-scale-in` (framed block expands). Section-specific
motion (hero intro, pinned horizontal gallery, velocity marquee, stacking process cards) sits in those
components. Everything is switched off for visitors with "reduce motion" turned on.

## Editing content

All text, contact details, services, projects, stats and press items are in
[`src/data/site.js`](src/data/site.js). Items marked `CONFIRM` need the studio's sign-off.

## Images

Source photos are in `assets-src/` (taken from the current kaleidoarchitects.com).
To add or replace photos, drop JPGs into `assets-src/` and run:

```bash
npm run images
```

This writes responsive WebP files to `public/images/` and updates `src/data/image-manifest.json`.
Refer to a photo in `site.js` by its lowercase filename without extension (e.g. `proj2-1`).
