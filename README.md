# Data Story Kit

**Turn open data into a story people understand.** One JavaScript file and one stylesheet: slides that fit any phone,
quizzes, live numbers, and a source for every claim. No framework, no build step, no dependencies.

![The starter story on a phone: the answer, a picture of 100 people, and a quiz](docs/images/starter.png)

## Start in five minutes

```sh
git clone https://github.com/ramialbatal/data-story-kit.git
cd data-story-kit
python3 -m http.server 8000
```

Open http://localhost:8000/starter/. It is a complete small story with live World Bank data, in two files:
[`index.html`](starter/index.html) (the words) and [`story.js`](starter/story.js) (the data and the picture).

Then [make it your own](docs/getting-started.md): the guide goes from your question to a page online.

## What you get

- **A cover that answers the question** in one line, with a colour and a small picture that shows why.
- **A story, one idea per step**, that never needs scrolling, with Next and Back always in the same place.
- **Quizzes and sliders**, so readers take part instead of only reading.
- **"Where do these numbers come from?"**, a list of sources anyone can open or share with a link.
- **Live counters** that stay smooth and light, and say what they are: a model, not a measurement.
- **English, French, Spanish and Arabic** (right to left), keyboard and screen reader support, "reduce motion".
- **A widget** so other websites can embed your page.

## Made with it

| Project | The question | Code |
|---|---|---|
| [CO₂ Emissions Tracker](https://ramialbatal.github.io/co2-emissions-tracker/) | How much CO₂ can we still release? | [code](https://github.com/ramialbatal/co2-emissions-tracker) |
| [Renewable Energy Tracker](https://ramialbatal.github.io/renewable-energy-tracker/) | Is renewable power growing fast enough? | [code](https://github.com/ramialbatal/renewable-energy-tracker) |
| [Global Warming Tracker](https://ramialbatal.github.io/global-warming-tracker/) | How close are we to the Paris limits? | [code](https://github.com/ramialbatal/global-warming-tracker) |
| [Unemployment Tracker](https://ramialbatal.github.io/unemployment-tracker/) | Are there enough jobs in the world? | [code](https://github.com/ramialbatal/unemployment-tracker) |
| [Peace Tracker](https://ramialbatal.github.io/peace-tracker/) | What does the world spend on its armies, and how many lives does war take? | [code](https://github.com/ramialbatal/peace-tracker) |

## Use it in your page

Load a release, pinned to its exact version or commit (never `@main`), so a change here can't break your page by surprise.
[`CHANGELOG.md`](CHANGELOG.md) lists every version. Replace `<pin>` below:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/ramialbatal/data-story-kit@<pin>/data-story-kit.css">
<script type="importmap">
  { "imports": { "data-story-kit": "https://cdn.jsdelivr.net/gh/ramialbatal/data-story-kit@<pin>/data-story-kit.js" } }
</script>
<script type="module" src="story.js"></script>
```

```js
// story.js
import * as C from "data-story-kit";

C.showAnswer(C.message("ok", "74 in 100 people are online", "Up from 16 in 2005."));
C.setState("ready");
```

Your page sets its colours with five variables: `--accent`, `--accent-2`, `--tint`, `--glow`, `--on-accent`.

The kit was called clock-core until January 2027. Pages that load `clock-core.js` and `clock-core.css` keep working.

## What's inside

| Group | Exports | Notes |
|---|---|---|
| Time (UTC) | `YEAR`, `yearStart`, `msPerYear`, `SEC_PER_YEAR`, `yearFraction`, `tYears` | `tYears` gives fractional years, e.g. 2026.89 |
| Formats | `fmt[0..3]`, `shown`, `shownSign`, `signed`, `signedPct`, `pct`, `digits`, `escapeHtml` | Compare and colour with `shown` (value as displayed); `signed` never shows "-0"; escape any data text put into HTML |
| Data | `fetchText`, `fetchCsv`, `fetchJson`, `parseCsv`, `num`, `seriesByCode`, `namesByCode`, `once` | Strict parsing (bad cells are skipped, not misread); `once` caches a loader and retries after a failure |
| Models | `project`, `interpolateMidYear`, `neededGrowth`, `verdict`, `restOfWorld` | Pure functions, unit tested; `verdict` works for rising and falling goals ("Close" = at least 85% of the needed pace) |
| Rendering | `sparkline`, `changeClass`, `trendText`, `wireHistory`, `sortInto`, `showVerdict` | Colours follow which direction is good, as displayed |
| Messages | `message`, `TONE_ICON`, `showAnswer`, `statusCard`, `badge`, `wireShowAll` | The plain-language layout: answer banner, traffic-light cards, badges, short lists |
| Stories | `startDeck`, `startStory`, `promiseChart`, `steadyCard`, `wireSources` | Cover, slides, quizzes, the small picture in the answer, a card that never changes height, and the list of sources |
| Ticker | `startTicker`, `stopTicker`, `setText` | About 10 redraws a second, writes only changed text, survives errors, reloads at New Year |
| Languages | `startLanguage`, `t`, `tOr`, `addStrings`, `setLang`, `lang`, `locale`, `isRtl`, `regionName`, `flagRegion`, `translatePage`, `addLangPicker`, `LANGS` | English, French, Spanish, Arabic (right to left); numbers follow the language; country names come from the browser |
| Actions and counts | `wireActions`, `startStats`, `track` | "What can I do?" sheet; anonymous visit counts with GoatCounter (no cookies) |
| Embeds | `wireEmbed`, `isEmbed`, `clockUrl` | The tracker as a small widget for other websites (`?embed=1`), and the "Put this on your website" dialog |
| Scene | `startScene`, `seeded` | Runs the animated picture behind the header: sharp on any screen, pauses off screen, a still frame for "reduce motion" |
| Page | `setState`, `wireHelp`, `fill`, `showVerdict` | Loading, ready and error states; the "?" pop-up; verdict badges |

Every export has JSDoc types in [`data-story-kit.js`](data-story-kit.js); editors and agents get type hints and checks for free.

## Develop

```sh
npm install        # installs the TypeScript checker only (no runtime dependencies)
npm run check      # style (no em or en dashes) + types + unit tests
```

The same checks run on every pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [developer notes](docs/README.md)
for how the trackers are built, lessons learned and rules for new code.

## Release

1. In the pull request: update `CHANGELOG.md` and `version` in `package.json`, run `npm run check`, and run each
   tracker's smoke test against your checkout (`KIT_DIR=../data-story-kit npm run smoke` in the tracker's folder).
2. After merging, add the merge commit to `CHANGELOG.md` and, optionally, create a GitHub release with a
   **lowercase** tag such as `v1.2.0`. Trackers can pin either the commit or the tag.
3. In each tracker, change the pin (a commit SHA or the tag) in three places: the two URLs in `index.html` and the
   `data-story-kit` dev dependency in `package.json`. Check the new CDN URL returns 200 first:
   `curl -sI https://cdn.jsdelivr.net/gh/ramialbatal/data-story-kit@<pin>/data-story-kit.js | head -1`.

## Licence

[MIT](LICENSE). Data used by the trackers comes from their own sources under their own licences (see each tracker).
