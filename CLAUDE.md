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

## Release

The add-on ID is `sort-buttons-for-youtube@piro0919` and can never change once signed.

Not released yet. Still to do: icon, landing page, `update_url` in the manifest, `scripts/release.mjs`, CI. The icon and the landing page are shown to the user before anything is published or signed.

## Conventions

- Commit messages: English Conventional Commits, lowercase type/scope/body, no trailing period
- README and code comments in English
