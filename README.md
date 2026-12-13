# VPN & Network Field Guide — the TUKTUKVPN blog

Static site by **IDEACLE Team, IDEACLE Co., Ltd.** (Chiang Mai, Thailand), the company that operates TUKTUKVPN.
Repository: `tuktukvpn/tuktukvpn.github.io` → https://tuktukvpn.github.io/

Plain HTML + one CSS file (`assets/style.css`). No JavaScript, no analytics, no cookies, no third-party requests (the font is self-hosted; see `assets/PROVENANCE.md`).

This is an informational site. It does not sell anything: there are no prices, plans or checkout here, in line with GitHub Pages' rule against sites that are primarily for commercial transactions. Product details live on tuktukvpn.com.

## Pages

| Path | Topic | Links to tuktukvpn.com |
|---|---|---|
| `/` | Guide index and about | / |
| `/public-ip-terminal/` | Public and private IP from the terminal | /what-is-my-ip |
| `/nat-cgnat-reference/` | NAT, CGNAT and special address ranges | /learn |
| `/vpn-test-checklist/` | Before/after VPN test checklist (print-friendly) | /what-is-my-ip, /learn |
| `/install-vpn-debian-apt/` | apt repository install reference | /download, /pricing |
| `/vpn-protocols-field-notes/` | WireGuard, Hysteria2, VLESS + Reality | /learn |

Every page also links to tuktukvpn.com in the header, footer and end-of-article note. All outbound links to tuktukvpn.com carry `utm_source=github-pages&utm_medium=guide&utm_campaign=dofollow_dec26` and have no `rel` attribute (followed links).

## Publish

GitHub Pages serves the `main` branch root, so a push to `main` publishes the site. The sitemap is `https://tuktukvpn.github.io/sitemap.xml`.

## Local preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

## Corrections

official@tuktukvpn.com
