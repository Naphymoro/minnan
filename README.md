# In loving memory of Jane Anyango Odhiambo (Min Nan), 1965 - 2026

Memorial website with the funeral programmes.

Designed by Anaboh Graphix @ cenatt.

Live site: https://naphymoro.github.io/minnan/

- Monday 28th December 2026 - body collection, homecoming and overnight vigil (Migori District Referral Hospital to Anjego, Family Home)
- Tuesday 29th December 2026 - funeral and burial at the family home in Anjego

## Files

- `index.html` - the website (single page, no build step)
- `assets/pdf/` - the printable programmes and the QR code sheet
- `assets/pages/` - page images used by the online booklet viewer
- `assets/img/` - photographs

QR codes on the printed sheet open https://naphymoro.github.io/minnan/#day1 and https://naphymoro.github.io/minnan/#day2, so they keep working when the PDFs here are updated.

## Publishing

GitHub Pages serves the site from the `gh-pages` branch. Edit `main` only: the workflow in `.github/workflows/publish.yml` copies `main` to `gh-pages` on every push.

## Security and privacy

- Everything is served from this repository: no third-party scripts, fonts, trackers or analytics. Fonts are self-hosted (SIL Open Font License, see `assets/fonts/`).
- A strict Content Security Policy only allows scripts, styles, images and fonts from this site, and blocks forms, plug-ins, frames and outside connections.
- Links pass no referrer to other sites, and the page refuses to run inside another site's frame.
- The site has no forms, logins or stored visitor data. The "light a candle" choice is kept only in the visitor's own browser.

## Links

- Full page: https://naphymoro.github.io/minnan/
- 28 December only: https://naphymoro.github.io/minnan/#day1
- 29 December only: https://naphymoro.github.io/minnan/#day2
