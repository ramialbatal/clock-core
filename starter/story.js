// A complete small data story. Read it from top to bottom, then change the data and the words to tell your own.
import * as C from "data-story-kit";

// 1. The data: one public address that any website may read. Here: internet users, % of the world's people.
const DATA = "https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?format=json&per_page=100";

/** @returns {Promise<[number, number][]>} [year, people out of 100], oldest first */
async function load() {
  const [, rows] = await C.fetchJson(DATA);
  return rows.filter((r) => r.value != null).map((r) => [Number(r.date), r.value]).sort((a, b) => a[0] - b[0]);
}

// 2. The sources: say where every number comes from, and how sure it is.
C.addStrings("en", {
  "from.users.t": "People online",
  "from.users.x": "The share of the world's people who used the internet in the last three months, estimated by the International Telecommunication Union (ITU).",
});
C.wireSources([{ key: "users", links: [
  { name: "World Bank, internet users", url: "https://data.worldbank.org/indicator/IT.NET.USER.ZS" },
  { name: "ITU DataHub", url: "https://datahub.itu.int/" }] }]);

// 3. The picture: 100 people, the first `n` of them lit.
const people = document.getElementById("people");
people.innerHTML = "<i></i>".repeat(100);
const light = (n) => [...people.children].forEach((dot, i) => dot.classList.toggle("on", i < n));

// 4. Put it together.
try {
  const years = await load();
  const [first, then] = [years[0][0], Math.round(years[0][1])];
  const [last, now] = [years.at(-1)[0], Math.round(years.at(-1)[1])];

  // Fills every element marked data-first, data-now and so on
  const words = { first, last, now, offline: 100 - now, "offline-then": 100 - then };
  for (const [name, value] of Object.entries(words)) C.fill(name, value);

  C.showAnswer(C.message("ok", `${now} in 100 people are online`, `Up from ${then} in ${first}.`),
    C.promiseChart({ real: years, from: first, to: last }));
  document.getElementById("years").innerHTML = years.map(([y, v]) => `<li>${y}: <b>${Math.round(v)}</b></li>`).join("");

  const guess = document.getElementById("guess"), out = document.getElementById("guess-out");
  let answered = false;
  const showGuess = () => { out.textContent = `${answered ? then : guess.value} out of 100`; light(answered ? then : guess.value); };
  guess.addEventListener("input", showGuess);

  // Called every time a step appears: draw what its words say
  const onStep = (step) => {
    if (step === "quiz") showGuess(); else light(now);
  };
  const onCheck = () => {
    answered = true;
    guess.hidden = true;
    document.getElementById("ask").textContent = `You said ${guess.value}. The real number is:`;
    showGuess();
  };

  const story = C.startStory(document.getElementById("story"), onStep, { onCheck, onEnd: () => deck.numbers() });
  const deck = C.startDeck(() => story.open);
  C.setState("ready");
} catch (err) {
  console.error(err);
  C.setState("error", "Please try again in a moment.");
}
