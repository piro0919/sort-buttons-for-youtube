# Sort Buttons for YouTube

A Firefox extension that shows Latest, Popular and Oldest as buttons side by side on YouTube channels.

YouTube folds the three into a dropdown on channels that have members-only videos. This puts them back in a row, next to "Members only" and "Public". Channels that already show buttons stay as they are.

It asks for no extra permissions and sends nothing anywhere.

## Install

Download the signed `.xpi` from the [latest release](https://github.com/piro0919/sort-buttons-for-youtube/releases/latest) and open it in Firefox. Updates arrive automatically.

## Development

```sh
pnpm install
pnpm build      # outputs dist/
pnpm test
pnpm typecheck
pnpm lint
```

To try it, open `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on", and pick `dist/manifest.json`.

## License

MIT
