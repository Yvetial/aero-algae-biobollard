# AERO-ALGAE — Smart Bio-Bollard

Rod-shaped annular photobioreactor street bollard site for tropical urban air-pollution mitigation,
UHI cooling, and upstream cosmetic biomass cultivation.

- App source: `web/src` (Vite + React + Tailwind v4, single-file bundle)
- Build: `cd web && npm install && node build.mjs` → output in `web/dist` (2 assets, ~0.5 MB)

Deploy: served as a static site (`web/dist` is Vercel's `outputDirectory`; `web/package.json` build via `node build.mjs`).
