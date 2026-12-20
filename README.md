# VidCast-assets

On-demand content repository, procedural asset generators, and GitHub Pages project website for **VidCast**.

The VidCast Windows installer ships with **zero art content**. Everything in this repository is downloaded on demand by the app via GitHub Releases + jsDelivr CDN (with `raw.githubusercontent.com` fallback), verified with SHA-256 hashes.

## Structure
- `manifest.json` — root content manifest (generated, never hand-edited)
- `catalog/` — lightweight per-category catalogs (`characters.json`, `elements.json`, `backgrounds.json`, `audio.json`, `animations.json`, `transitions.json`)
- `characters/`, `elements/`, `backgrounds/`, `animations/`, `audio/`, `fonts/`
- `schemas/` — JSON schemas for validation
- `scripts/` — `status.mjs`, `generate/`, `validate-assets.mjs`, `build-asset-index.mjs`, `publish.mjs`
- `site/` — static GitHub Pages website (no build step, no tracking)
- `ASSET_PLAN.md` — editable target counts, Wishlist, and Do-not-generate list
- `GENERATE_ASSETS.md` — repeatable generation loop

## Generate More Assets Later
1. Edit `ASSET_PLAN.md` (add items to **Wishlist** or raise target counts).
2. Run `npm run status`.
3. Run `npm run generate`.
4. Run `npm run validate && npm run index`.
5. Run `npm run publish` (or trigger `.github/workflows/publish.yml` manually in GitHub Actions).

## License
See [LICENSE](./LICENSE) (**VidCast Assets License v1.0**): free to use inside videos created with VidCast, including commercial videos. Redistributing the raw files as a standalone pack is not permitted.
