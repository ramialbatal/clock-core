# Notes for AI assistants working in this repository

- This is Data Story Kit, called clock-core until January 2027: the shared ES module (`data-story-kit.js`) and
  stylesheet (`data-story-kit.css`) used by five trackers in separate repositories (listed in `docs/README.md`). Read `docs/README.md`, then `docs/lessons-learned.md` and
  `docs/adding-a-tracker.md`, before changing anything.
- No runtime dependencies, no build step. Every export has JSDoc types; keep `npm run typecheck` clean.
- Add a unit test in `test/data-story-kit.test.js` for every change to a pure function.
- Changing or removing an export or CSS class is a breaking change (new major version). Update `CHANGELOG.md` and
  `package.json` `version` with every code change (docs-only changes don't need a version).
- Colour and verdict logic must compare values as displayed: use `shown` / `shownSign`, never the raw number.
- Before finishing: `npm run check`, and run a tracker's smoke test against this checkout
  (`KIT_DIR=../data-story-kit npm run smoke` in the tracker's folder).
- Writing style: no em dashes or en dashes anywhere (text, comments, images). Professional but approachable.
