# Contributing to data-story-kit

data-story-kit is the shared code behind the five trackers listed in the README. A change here reaches every tracker once
they upgrade to the new release, so changes need a little more care than in a single tracker.

## Setup and checks

```sh
npm install        # TypeScript checker only; data-story-kit has no runtime dependencies
npm run check      # house style (no em or en dashes) + types + unit tests
```

The same checks run on every pull request.

## Rules

- **Only shared things belong here.** If only one tracker needs it, keep it in that tracker.
- **Pure functions get tests** in `test/data-story-kit.test.js`, with small hand-checkable numbers.
- **Types:** every export has JSDoc types; `npm run typecheck` runs TypeScript in strict mode.
- **Don't break trackers:** changing or removing an export, or a CSS class a tracker uses, is a breaking change and needs a
  new major version (`v2.0.0`). Adding is fine in a minor version.
- **Test with a real tracker** before releasing: in a tracker's folder, run `KIT_DIR=../data-story-kit npm run smoke`.
- **Style:** professional but approachable; no em dashes or en dashes anywhere.

## Releasing

See [README.md](README.md#release): changelog and version in the pull request, smoke-test a tracker against your checkout,
then bump each tracker's pin in three places (two URLs in `index.html`, one in `package.json`).

More detail in the [developer notes](docs/README.md).

## Licence

By contributing, you agree that your contributions are licensed under the [MIT licence](LICENSE).
