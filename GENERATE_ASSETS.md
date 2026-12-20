# How to Generate More Assets (AI Agent & Contributor Loop)

Follow this repeatable loop whenever generating new batches for **VidCast-assets**:

1. **Read `ASSET_PLAN.md`** — check targets, the **Wishlist**, and the **Do not generate** list.
2. **Check status**:
   ```bash
   npm run status
   ```
   This compares `ASSET_PLAN.md` against `catalog/*.json`, prints a done/missing table, and writes `STATUS.md`.
3. **Generate the next batch**:
   ```bash
   npm run generate
   ```
   Never duplicate existing IDs, never overwrite existing IDs unless explicitly requested, and bump an item's `version` if it changes.
4. **Validate and rebuild index**:
   ```bash
   npm run validate
   npm run index
   ```
   Every SVG must have a transparent background, consistent canvas, valid XML, and stay under the size cap.
5. **Publish** (after reviewing `git status`):
   ```bash
   npm run publish
   ```
   Or trigger the manual `publish.yml` workflow from the GitHub Actions tab.
