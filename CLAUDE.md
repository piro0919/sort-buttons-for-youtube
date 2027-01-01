# Sort Buttons for YouTube

Firefox extension. On YouTube channels, the Latest / Popular / Oldest dropdown becomes buttons side by side.

## What it does (and only this)

- `src/chips.ts` turns YouTube's chip bar data with a dropdown into data with one chip per entry (pure functions)
- `src/content.ts` finds the bar, hands the new data back to YouTube's own element, and paints which chips are selected
- No permissions, no background script, no settings, no toolbar icon

## Decisions

- The user asked for the three sort options as buttons side by side by default, and nothing else
- Name: Sort Buttons for YouTube, in line with the other "... for Google" add-ons. Turned down: Sort Chips for YouTube, Narabi
- YouTube's own chips are used, so the look, the theme and the language follow YouTube
- The selected sort and the selected filter ("Members only", "Public") are both shown as selected
- Scope is every tab of a channel page that has the dropdown, not only Videos. Shorts and Live had plain chips where checked
- Released like Email Copier for Google: public repository, icon, landing page at `sort-buttons-for-youtube.kkweb.io`, AMO unlisted signing, `update_url` on the landing page

## Findings (Firefox 162, January 2027)

- The dropdown was seen only on channels with members-only videos, signed out as well. Other channels get plain chips
- The data is at `data.header.chipBarViewModel` of `ytd-rich-grid-renderer`. Setting it with Polymer's `set()` redraws the chips at once and leaves the videos alone. This needs `"world": "MAIN"`
- Every entry of the dropdown carries its own command, which works as a chip's `tapCommand` unchanged
- YouTube sends the header again after each click, with the dropdown in it, so the data is converted every time
- YouTube's bar keeps one selected chip. Sort and filter can both be on, so `content.ts` paints the selected state itself
- If the data has an unknown shape, the dropdown is left as it is

## Checking in Firefox

Drive a real Firefox through Marionette with an empty profile: `--marionette --headless -no-remote -profile <dir>`, `marionette.port` in `user.js`, then `Addon:Install` with `dist/`. No sign-in is needed: `@maboroshi-cm` and `@LinusTechTips` show the dropdown, `@QuizKnock` does not. Checked signed out only; signed in is not checked yet.

## Commands

- `pnpm build` → `dist/`
- `pnpm test`, `pnpm typecheck`, `pnpm lint` (web-ext lint on `dist/`)
- In `lp/`: `pnpm lint`, `pnpm typecheck`, `pnpm build`

## Layout

- `assets/icon.png` the original icon: a sewing button (a pun on "Buttons") whose three stitches read as a sort symbol. Designed with ChatGPT, then redrawn with true circles and thicker stitches. `src/icons/` are the exported sizes; the 16px one is drawn separately, without the holes and with indigo lines. No YouTube logo, play symbol or red
- `lp/` the landing page (Next.js + next-intl, Vercel project root). Not based on the other piro0919 landing pages
  - One short column, kept small on purpose: the first version (hero, demo, steps, questions, closing panel) was turned down as too much for a one-feature add-on. Do not add sections back
  - Composition follows dearrow.ajay.app: icon and name, one paragraph, the before/after picture, the download
  - The before/after picture is drawn, not captured, with YouTube's measured chip sizes. No YouTube logo
  - The download button reads the newest entry of `lp/public/updates.json`
  - Switch languages with next-intl's `Link`: a plain link to `/` bounces back to the language stored in the cookie
- `scripts/release.mjs` AMO unlisted signing. It talks to the AMO API directly because `web-ext sign` intermittently returns `Unknown JWT iss`

## Release

The add-on ID is `sort-buttons-for-youtube@piro0919` and can never change once signed.

0.1.0 was released on 2027-01-02. It was submitted on the AMO developer hub by hand, without API keys.

1. Bump `version` in `src/manifest.json` (AMO never accepts the same version twice)
2. `AMO_JWT_ISSUER=... AMO_JWT_SECRET=... node scripts/release.mjs` — builds, signs, saves the `.xpi` in `web-ext-artifacts/`, and appends the version to `lp/public/updates.json`
3. `gh release create vX.Y.Z web-ext-artifacts/sort-buttons-for-youtube-X.Y.Z.xpi`
4. Commit and push. The landing page deploy publishes `https://sort-buttons-for-youtube.kkweb.io/updates.json`, which installed copies poll through `update_url`

Without API keys, step 2 can be done on the site: `pnpm build`, `pnpm exec web-ext build --source-dir dist --overwrite-dest`, upload the zip at `https://addons.mozilla.org/developers/addon/submit/distribution` as "On your own" (for a later version, "Upload New Version" on the add-on's page), answer "yes" to the source code question because esbuild bundles the code, and attach `git archive` of the repository. Approval took a few minutes. Then compute `update_hash` from the downloaded `.xpi` the way `scripts/release.mjs` does.

`update_link` points at the GitHub release asset, so do step 3 before step 4. Never hand-edit `update_hash`.

## Conventions

- Commit messages: English Conventional Commits, lowercase type/scope/body, no trailing period
- README and code comments in English
