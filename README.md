# TUKTUKVPN Technical Field Guide

Static reference site by **IDEACLE Team, IDEACLE Co., Ltd.** (Chiang Mai, Thailand).
Repository: `tuktukvpn/tuktukvpn.github.io` → https://tuktukvpn.github.io/

Plain HTML + one CSS file. No build step, no JavaScript, no analytics, no cookies.

## Pages

| Path | Topic | Links to tuktukvpn.com |
|---|---|---|
| `/` | VPN & Network Field Guide: index and about | /pricing |
| `/public-ip-terminal/` | Public and private IP from the terminal | /what-is-my-ip |
| `/nat-cgnat-reference/` | NAT, CGNAT and special address ranges | /learn |
| `/vpn-test-checklist/` | Before/after VPN test checklist (print-friendly) | /what-is-my-ip, /learn |
| `/install-vpn-debian-apt/` | apt repository install reference | /download, /pricing |
| `/vpn-protocols-field-notes/` | WireGuard, Hysteria2, VLESS + Reality | /learn |

All outbound links to tuktukvpn.com carry `utm_source=github-pages&utm_medium=guide&utm_campaign=dofollow_dec26` and have no `rel` attribute (followed links). Prices, where mentioned, are USD and card-only.

## Publish (when approved)

```bash
git remote add origin https://github.com/tuktukvpn/tuktukvpn.github.io.git
git push -u origin main
```

For a user/organization site (`<name>.github.io`), GitHub Pages serves the `main` branch root by default.
After the site is live, submit `https://tuktukvpn.github.io/sitemap.xml` in Google Search Console.

## Local preview

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

## Corrections

contact@ideacle.ai
