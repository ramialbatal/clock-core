# Developer notes

How the trackers were built, how they work, what went wrong along the way, and the rules for adding to them. These
notes cover data-story-kit and the trackers.

| Project | The question | Code |
|---|---|---|
| [CO₂ Emissions Tracker](https://ramialbatal.github.io/co2-emissions-tracker/) | How much CO₂ can we still release? | [code](https://github.com/ramialbatal/co2-emissions-tracker) |
| [Renewable Energy Tracker](https://ramialbatal.github.io/renewable-energy-tracker/) | Is renewable power growing fast enough? | [code](https://github.com/ramialbatal/renewable-energy-tracker) |
| [Global Warming Tracker](https://ramialbatal.github.io/global-warming-tracker/) | How close are we to the Paris limits? | [code](https://github.com/ramialbatal/global-warming-tracker) |
| [Unemployment Tracker](https://ramialbatal.github.io/unemployment-tracker/) | Are there enough jobs in the world? | [code](https://github.com/ramialbatal/unemployment-tracker) |
| [Peace Tracker](https://ramialbatal.github.io/peace-tracker/) | What does the world spend on its armies, and how many lives does war take? | [code](https://github.com/ramialbatal/peace-tracker) |

The trackers were called clocks, and the kit clock-core, until January 2027.

## Read in this order

New here? Start with [Your first data story](getting-started.md).

1. [How we built it](how-we-built-it.md): the story and the main decisions, in the order they were made.
2. [How it works](how-it-works.md): repositories, files, data flow, the models behind each counter and goal bar.
3. [Lessons learned](lessons-learned.md): what didn't work, and what we changed because of it. Read this before
   touching any data source.
4. [Adding a tracker](adding-a-tracker.md): rules and a checklist for new trackers or features, so we don't duplicate code,
   read data badly or show numbers that mislead.

## The short version

- **Static pages, no server, no build step.** Each tracker is plain HTML, CSS and ES modules. Data is fetched live in
  the visitor's browser from public APIs that allow cross-origin requests.
- **Official yearly data, turned into a live counter.** A yearly figure is projected to this year where needed and
  spread evenly over the year. The counters are a model, not a measurement, and every page says so.
- **Every counter needs a reference point.** Each tracker has a goal section: a bar that fills toward an official
  target, a pace check, and a verdict badge.
- **One shared core, pinned by version.** Helpers used by more than one tracker live in data-story-kit and are loaded from a
  release or exact commit. Never copy them into a tracker.
- **Tested.** Calculations are pure functions in each tracker's `js/model.js`, with unit tests. A smoke test opens every
  page in a real browser with real data. Both run on every pull request.
- **House style:** no em dashes or en dashes anywhere (text, code comments, images). `npm run style` checks it.
