# Your first data story

From a question to a page online. You need a text editor, a browser, and a little HTML and JavaScript.

## 1. Run the starter

```sh
git clone https://github.com/ramialbatal/data-story-kit.git
cd data-story-kit
python3 -m http.server 8000
```

Open http://localhost:8000/starter/ and click through it. Opening the file directly does not work: browsers only load
modules from a web address.

## 2. Copy it into your own project

Copy `starter/index.html` and `starter/story.js` into a new folder. In `index.html`, load the kit from the web instead of
from the folder above (`<pin>` is a version or a commit from the [changelog](../CHANGELOG.md)):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/ramialbatal/data-story-kit@<pin>/data-story-kit.css">
<script type="importmap">{ "imports": { "data-story-kit": "https://cdn.jsdelivr.net/gh/ramialbatal/data-story-kit@<pin>/data-story-kit.js" } }</script>
```

## 3. Start with one question and its answer

Write the question a friend would ask, then the answer in one short line. That line is the cover:

```js
C.showAnswer(C.message("bad", "Not falling yet", "Emissions rose again last year."));
```

The first word is the colour: `"ok"` is green and only for good news, `"warn"` is amber, `"bad"` is red.

## 4. Use your data

Change `DATA` and `load()` in `story.js`. The address must allow other websites to read it:

```sh
curl -sI "<your address>" | grep -i access-control-allow-origin    # must print: *
```

If it does not, save a copy of the data next to your page, with its date. `C.fetchJson` and `C.fetchCsv` read both.

## 5. Draw one picture, and keep it

The starter shows 100 people, because "16 in 100" is easier to see than "15.7%". Pick one picture that fits your subject and
let it change with each step. `onStep(name)` is called every time a step appears: draw there what the words say.

## 6. Write the steps

Each step is one block in `index.html`:

```html
<div data-step="offline">
  <h3>How many are still offline?</h3>
  <p>One or two short sentences.</p>
</div>
```

- One idea per step, and a title that fits on one line.
- Never say the same number twice unless it has changed.
- For a quiz, add `data-wait data-check="Check my answer"`. `onCheck` then shows the real answer. Ask something the reader
  has not been told yet.
- Put a result above its slider: on a phone, the hand covers what is below.

## 7. Say where every number comes from

Each entry in `C.wireSources` has a title, a sentence on how we know, and links to the original source. A link to your page
that ends in `#sources` opens the list, so you can send it to anyone who asks.

## 8. Put it online

Push the folder to a public GitHub repository, then open Settings, Pages, choose "Deploy from a branch", `main` and
`/ (root)`. Your story is online a minute later.

Before you share it, try it on a small phone.

## Going further

- Live counters, goals, countries, four languages and widgets: [How it works](how-it-works.md).
- A full tracker, step by step: [Adding a tracker](adding-a-tracker.md).
- What went wrong for us, so that it does not for you: [Lessons learned](lessons-learned.md).
