# TUKTUKVPN on GitHub Pages: blog and plans

Static site by **IDEACLE Team, IDEACLE Co., Ltd.** (Chiang Mai, Thailand), the company that operates TUKTUKVPN.
Repository: `tuktukvpn/tuktukvpn.github.io` → https://tuktukvpn.github.io/

Plain HTML + one CSS file (`assets/style.css`). No build step, no JavaScript, no analytics, no cookies, no third-party requests (fonts are self-hosted; see `assets/PROVENANCE.md`).

## Pages

| Path | Topic | Links to tuktukvpn.com |
|---|---|---|
| `/` | Sales page (English, USD): plans, free trial terms, refund, features, download | /pricing, /trial-terms, /refund, /download, /privacy |
| `/th/` | Sales page (Thai, THB, card or PromptPay) | /th/pricing, /th/trial-terms, /th/refund, /th/download, /privacy |
| `/blog/` | VPN & Network Field Guide: blog index and about | /pricing |
| `/public-ip-terminal/` | Public and private IP from the terminal | /what-is-my-ip |
| `/nat-cgnat-reference/` | NAT, CGNAT and special address ranges | /learn |
| `/vpn-test-checklist/` | Before/after VPN test checklist (print-friendly) | /what-is-my-ip, /learn |
| `/install-vpn-debian-apt/` | apt repository install reference | /download, /pricing |
| `/vpn-protocols-field-notes/` | WireGuard, Hysteria2, VLESS + Reality | /learn |

All outbound links to tuktukvpn.com carry `utm_source=github-pages&utm_medium=guide&utm_campaign=dofollow_dec26` and have no `rel` attribute (followed links).

Prices on `/` and `/th/` are copied from tuktukvpn.com, and each page shows the date they were checked. When prices, the trial or the refund terms change on tuktukvpn.com, update both sales pages the same day.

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
