# Asset provenance

Every image, icon and font on this site comes from the TUKTUKVPN brand set served at `https://tuktukvpn.com/assets/paper-theatre/`. None was made for this site except the social preview card, which is composed from those files. The upstream notice, with the full art lineage, is at https://tuktukvpn.com/assets/paper-theatre/NOTICE.txt.

## Raster art (`assets/img/`)

All files were fetched from production on 2026-12-13. They were resized with ImageMagick to WebP at quality 82 with the alpha channel kept and metadata stripped.

The art was generated for TukTukVPN with OpenAI image_gen. The prompts and lineage are in the upstream provenance manifest that NOTICE.txt refers to.

| File | Source (under `/assets/paper-theatre/`) |
|---|---|
| `truck-front45-720.webp` | `truck-front45.webp` |
| `og-tuktukvpn.jpg` | Composed here (1200×630) from `truck-front45.webp`, with wordmark and caption text set in Bricolage Grotesque |
| `icon-32.png`, `/apple-touch-icon.png`, `/favicon.ico` | `https://tuktukvpn.com/icon.png` and `/favicon.ico` |

## Icons (`assets/icons/`)

These are copied unchanged from `flat/{network,route,shield,devices,wifi}.svg` and are TUKTUKVPN's own flat paper icons.

## Fonts (`assets/fonts/`)

**Bricolage Grotesque** is licensed under the SIL Open Font License 1.1, with the license text next to the file. It is pinned to `wdth=100`, subset to Latin, and converted to WOFF2 with fontTools from `fonts/BricolageGrotesque-VF.ttf`. The upstream source is google/fonts at commit `bd8f81dd`.
