# Changelog

Versions follow [semantic versioning](https://semver.org/): a clock written for `v1.x.y` keeps working with any later `v1`
release; breaking changes get a new major version. Clocks pin an exact commit (or a release tag). Tags are lowercase from
`v1.1.0` on.

## v2.6.0 (2027-01)

- New name: clock-core is now Data Story Kit, with `data-story-kit.js` and `data-story-kit.css`. `clock-core.js` and
  `clock-core.css` still work: they load the new files.
- New: `starter/`, a complete small story to copy, and a guide, `docs/getting-started.md`.

## v2.5.0 (2027-01)

- The words around widgets no longer say "clock" ("Put this on your website", "Open the full page"), in all four
  languages: the projects are now called trackers.

## v2.4.0 (2027-01)

- `promiseChart` takes `flat`: for a line whose point is that it stands still, the still years are bright and named, the
  years before them pale.

## v2.3.0 (2027-01)

- `promiseChart` takes `ahead` and `pace`: a line from today at today's pace, for a goal whose gap is still to come.

## v2.2.0 (2027-01)

- **New:** `wireSources` opens "Where do these numbers come from?": each number with how we know it, how sure we are, and
  links to the original sources. A link ending in `#sources` opens it at once. New strings: `core.sources.*`.
- **New:** `farYear` rounds years that are too far away to be exact.
- **New:** `steadyCard` keeps a card that changes with a slider as tall as its longest message, so the page never moves.
- `promiseChart` takes `goal`, the name of the dashed line, for a clock whose line is not a promise.

## v2.1.0 (2027-01)

- `wireHelp(id)` can wire a second explainer: a `<dialog id="<id>" class="popup">` with `data-open-<id>` and
  `data-close-<id>` buttons looks and works like the "?" one.
- **New:** `promiseChart` draws a small picture for the answer: what really happened, what was promised, and the gap.
  `showAnswer` takes it as an optional second argument. New strings: `core.reality`, `core.promise`.
- The answer's title stays on one line: its size follows its length.

## v2.0.0 (2027-01)

The clock becomes a set of slides. A clock without a story can upgrade without touching anything.

- **New:** `startDeck` turns the page into slides. The first is the cover, the answer and the live number on one screen;
  "Next" opens the story, and "All the numbers" the rest of the page. "Back" and the browser's back button return. On that page, "See the countries" shows there is more below.
- **Breaking:** `startStory` is now a presentation instead of a scroll story. Scrolling with a new button under every step
  confused visitors. One full-screen step shows at a time, with a small "Back" and a large "Next" that never move. The
  story must be a `<dialog class="story">` with a `.story-head`; a quiz names its button in `data-check`; the third argument
  holds `onCheck` (the quiz was answered) and `onEnd` (after the last step); `begin` is now `open`.
- **Removed:** `activeStep` and the string `core.continue`. New strings: `core.next`, `core.previous`, `core.numbers`,
  `core.countries`.

## v1.10.0 (2026-12)

- Scroll stories: `startStory` keeps one picture in view while short steps of text scroll past it, and tells the clock
  which step is being read, so the picture can change with the words. Each step has a "Continue" button (on phones
  always at the bottom of the screen), the picture shows a progress bar, and a quiz step can hold "Continue" back until
  it is answered (`data-wait`). Styles: `.story`, `.story-picture`,
  `.story-steps`, `.story-big`. First used by the Emissions Clock.

## v1.9.0 (2026-11)

From an accessibility and speed check of all five clocks (axe, Lighthouse, keyboard):

- Faster on phones: `startScene` draws the picture at standard resolution by default (new option `maxDpr`, default 1;
  it was capped at 2). The picture looks the same, and the time the page is blocked on a slow phone drops about
  15 times (about 3.8 s to 0.26 s in an 8 second test on the Emissions Clock).
- Steadier loading: the footer waits until the clock has loaded, and on phones the space for the language
  and embed buttons is kept from the start, so nothing jumps when the clock appears (layout shift was 0.25 to 0.33).
- Keyboard: a clear ring around the focused button, summary or formula box (some buttons only changed border colour).
  Clocks should give their scrolling formula box `tabindex="0"`, so keyboard users can scroll it.
- Phones: on a clock without a switch, the "?" now sits next to the language button. Centred, it was hidden behind a
  long "Add to your site" button (French, Arabic) on small phones.

## v1.8.3 (2026-11), commit `dfec615`

- "Try again" now reloads the whole page, and a page showing the error reloads by itself when the device comes back
  online or the visitor returns to the tab. A phone woken from sleep could show the error and stay stuck on it,
  because retrying inside the stale page kept failing; only pulling down to refresh worked.
- `fetchText` checks with the source every time (`cache: "no-cache"`), so a bad copy kept by the browser can't keep a
  page broken. Clocks no longer wire #retry themselves: `setState("error")` does it.

## v1.8.2 (2026-11), commit `84e352e`

- Small, short phones (iPhone SE size): an even shorter stage and the answer's title only; the big counter shrinks
  so 12-digit numbers stay on one line at 320 px.

## v1.8.1 (2026-11), commit `c48c54e`

- Phones: the answer and the live number fit on the first screen. Shorter stage without the subtitle, the coloured dot
  on the same line as the answer (everywhere), only the answer's first sentence (`showAnswer` puts the rest in
  `span.answer-more`), a smaller "What can I do?", and a clock without a switch puts its "?" in the top row.

## v1.8.0 (2026-11), commit `1574546`

- "What can I do?": `wireActions` and the `Action` type: a small button under the answer opens three sourced actions.
- Visit counts: `startStats` and `track` (GoatCounter: no cookies, no personal data; never on localhost or in tests).
- Share card mode (`?embed=1&card=1`, `<html data-card>`): the widget laid out for a 1200 by 630 link preview, with the
  clock's address. Clocks refresh their preview picture weekly with it.
- New strings: `core.act.*`, `core.done`, `core.stats`.

## v1.7.0 (2026-11), commit `cff672a`

- "Add to your site" moves from the bottom of the page to the top: a small pill next to the language picker, in a
  shared `.top-tools` row (top corner on wide screens, its own row on phones). New string `core.embed.short`.
- Tablets and small windows: the header starts lower so the centred title never meets the corner tools.

## v1.6.0 (2026-11), commit `b8f5dd7`

Translation review by language: plainer, more natural French, Spanish and Arabic.

- New: `signedPct` ("+2.8%", "+2,8 %" in French), used for every signed percentage so French spacing is consistent.
- `pct` is isolated in right-to-left text, so percentages always read the same way in Arabic.
- `trendText` translates "n/a" (new key `core.na`).
- Reviewed wording of clock-core's own French, Spanish and Arabic strings (for example French "Dans le mauvais sens",
  Spanish "Casi", Arabic "عرض كل الدول").

## v1.5.0 (2026-11), commit `36b7aea`

Every clock in four languages, and as a widget for other websites.

- Languages: `LANGS`, `lang`, `locale`, `isRtl`, `asLang`, `addStrings`, `t`, `tOr`, `hasText`, `setLang`,
  `regionName`, `flagRegion`, `translatePage`, `addLangPicker`, `startLanguage`. English, French, Spanish and Arabic
  (right to left). `fmt` and `pct` follow the language; `signed` keeps its sign in front in right-to-left text.
  clock-core's own words (verdicts, "Show all", "Yearly data", errors) are translated.
- `verdict()` results now also carry a `key` ("onTrack", "close", "offTrack", "backwards"): compare that, not the text.
- Embeds: `isEmbed`, `clockUrl`, `wireEmbed` (the "Put this clock on your website" dialog, and the widget's link back).
- CSS: logical (start/end) properties throughout so pages mirror in Arabic; the globe picker; the embed dialog; the
  widget layout (`html[data-embed]`); pages stay hidden while `html[data-i18n="pending"]`.

## v1.4.0 (2026-11)

Scenes: an animated picture behind the top of each clock, so the page shows what it is about at a glance.

- New: `startScene` (returns `stop` and `redraw`; handles pixel density, resizing, pauses off screen and in hidden tabs, a still frame for "reduce
  motion", errors hide the picture and leave the page working), `seeded` (repeatable random numbers for layouts),
  `SceneFrame` and `Scene` types.
- CSS: `.has-scene` and `.scene`: the header becomes a stage for the picture, which fades into the page below it;
  text on top of it gets a dark backing.

## v1.3.0 (2026-11), commit `ec72aee`

The plain-language design, shared by all clocks: answer first, a few traffic lights, details on demand.

- New: `Tone` and `Message` types, `TONE_ICON`, `message`, `showAnswer`, `statusCard`, `badge`, `wireShowAll`.
- CSS: answer banner, traffic-light status cards, badges, "More" fold-outs (`details.more-info`), "Show all" list,
  folding "How we calculate this" (`details.method`). Markup is documented at the top of that CSS block.

## v1.2.0 (2026-11), commit `93c4576`

- New shared helpers, moved out of the clocks: `restOfWorld` (lagging places count with their projection; never
  below 0), `changeClass` (good / bad / neutral, as displayed) and `trendText` ("▲ +1.2%").
- Docs: no hard-coded pins in examples; verdict thresholds documented; fixes from a newcomer-agent review.

## v1.1.0 (2026-11), commit `a797dbe`

Fixes from a full code review. No breaking changes.

- Ticker: an error in the callback is logged and the clock keeps ticking (it used to stop for good).
- Data: `parseCsv` handles line breaks inside quoted cells; new strict `num`; `seriesByCode` skips bad years and
  partly numeric cells (they used to become NaN or a wrong number), keeps the first of duplicate rows, takes a `where`
  filter; new `namesByCode`; `fetchText` reports HTTP errors for relative URLs correctly.
- Models: `project` uses the nearest year inside the trend window when one is missing (it used to fall back to the
  whole history) and returns 0 growth for non-positive values; `neededGrowth` handles a passed deadline; `verdict`
  works for falling goals and treats flat growth as "Off track", not "Going backwards".
- Display: new `shown` and `shownSign` to compare values as displayed; `signed`, `sparkline` and verdicts follow that
  rule; `sparkline` places points by year and takes a screen-reader `label`; `sortInto` puts missing values last;
  `showVerdict` keeps other classes; `setState` shows a generic message for an empty error.
- CSS: merged duplicate rules; "reduce motion" now also stops the fade, pop-up and button animations.
- Tooling: `npm test` works on Node 20 and Windows (`node --test`).

## v1.0.0 (2026-11), tagged `V1.0.0`, commit `7f64264`

First release as a standalone package, moved out of the `shared/` folder of `ramialbatal.github.io`.

- ES module with named exports (no globals), JSDoc types checked by TypeScript.
- New: `escapeHtml`, `seriesByCode`, `interpolateMidYear`, `showVerdict`; `project` takes an optional year for testing.
- Unit tests for formats, CSV parsing, models and verdicts (`npm test`).
- `clock-core.css` (was `clock-base.css`); the Emissions Clock's diagram styles moved to that clock.
