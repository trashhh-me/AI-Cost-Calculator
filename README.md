# AI Cost Calculator

An interactive exhibit, in English and Nepali, for **Jal, Jungle, Jameen:
Common Futures Forum 2026** (photo.circle and Indigenous Without Borders,
Patan, 17–20 December 2026). Visitors ask an AI a question, get a streamed
answer, and see what it used: **Bijuli** (electricity), **Jal** (water) and
**Jungle** (carbon), next to what a big data-centre AI would have used. A last
section, "From one prompt to a data centre", scales the visitor's conversation
up to ChatGPT's 2.5 billion prompts a day and sets it beside what studies have
measured for data centres and for training large models.

**The AI runs inside the browser, on the visitor's computer.** It is an
open-weight model (Qwen 2.5 Instruct, Apache 2.0 licence) run with
transformers.js. There is **no API key, no AI server and no bill**. The model
downloads once from Hugging Face (about 1.2 GB, or 0.5 GB for the smaller
one) and stays in the browser's cache; after that it answers without the
internet.

---

## Run it

### On a laptop (for the exhibition)

```
npm start
```

Then open `http://localhost:3000` in **a recent Chrome or Edge**. The first
time, wait for "The AI runs on this computer" under the question box (the
download takes a few minutes on good Wi-Fi). After that, the laptop can go
offline. **Do the first download the night before**, on the same laptop and
browser the visitors will use.

`npm start` needs only Node.js 20 or newer: there are no packages to install.

### On Apache (or any web host)

Upload the **contents of the `public/` folder**. That is all: Apache only
serves files, and the AI runs in each visitor's browser. `public/.htaccess`
sets the right file type for `.wasm` and turns on cross-origin isolation
(faster answers on computers without WebGPU). If Apache ignores `.htaccess`,
the page still works, just a little slower without WebGPU.

### Which model is used

| The computer has | Model | Download | Speed |
|---|---|---|---|
| Default, any modern browser | Qwen 2.5 0.5B Instruct (8-bit), on the processor | about 0.5 GB | a few words a second, simple answers |
| `?ai=gpu` and WebGPU (recent Chrome or Edge) | Qwen 2.5 1.5B Instruct (4-bit), on the graphics chip | about 1.2 GB | faster, better answers |

The smaller model is the default (most reliable). Add `?ai=gpu` to the address to try the bigger one. Both are set in
`public/js/config.js` (`ai`). Small models make mistakes, and they are weak
in Nepali; every answer carries a quiet note saying so.

The four suggestion buttons always use their prepared answers (shown
like any other answer), never the AI, so they work at once on any computer.
Typed questions go to the AI; while it is still downloading the page says
so, and if it cannot run, the message under the box says why.

**Use https.** Over plain http the AI still runs, but browsers give http
pages no storage, so the model downloads again on every visit.

### Kiosk tips
- Run the browser full-screen (kiosk mode) at `http://localhost:3000`.
- Close other heavy apps: the AI uses the graphics chip and memory.
- The server only listens on this computer (`127.0.0.1`). To reach it from
  another device on the network, start it with `HOST=0.0.0.0 npm start`.

---

## How the visitor's numbers are calculated

All coefficients are in `public/js/config.js`; all citations are in
`public/js/content.js` and on the **References** page.

**On this computer (measured time, stated assumptions):**
- **Tokens**: exact, counted by the model's own tokenizer (the input
  includes the hidden instruction and the earlier conversation).
- **Working time**: measured by the AI for each answer.
- **Bijuli · electricity** = seconds × 30 W (ASSUMPTION: a laptop working
  hard; range 15 W to 60 W).
- **Jal · water** = Wh × 0 to 17 mL. Nepal's electricity is almost all
  hydropower. Run-of-river plants return the water (0); reservoirs lose some
  to evaporation, median 17 L per kWh (Macknick et al., 2012). Shown as
  "up to".
- **Jungle · carbon** = Wh × 0.024 g CO₂e (hydropower life-cycle median,
  IPCC 2014), shown as how long a tree needs to absorb it (22 kg CO₂ a year,
  European Environment Agency).

**The same answer in a data centre (for comparison):**
- Electricity = input tokens × 0.00022 Wh + output tokens × 0.0006 Wh
  (Epoch AI, 2025).
- Water = Wh × (1.15 mL cooling, Google 2025 + 3.142 mL at power plants,
  Li et al. 2023).
- Carbon = Wh × 0.458 g (world-average grid, Ember 2026).

Per answer, a big data centre can be as efficient as a laptop, or more. The
exhibit says so: the difference is scale, and where the rivers, land and
power lines come from.

---

## Before opening: please check

1. **Three new figures to spot-check** in the original sources (the build
   machine could not open them): Macknick et al. 2012, hydropower water
   4,491 gal/MWh (about 17 L/kWh); IPCC AR5 WG3 Annex III, hydropower
   median 24 g CO₂e/kWh; EEA, a mature tree absorbs about 22 kg CO₂ a year.
2. **Assumptions** you may want to change in `config.js`: laptop power 30 W
   (15–60 W), 9 W LED bulb, phone battery 15 Wh, one drop = 0.05 mL.
3. **Nepali text**: have a native speaker read `public/js/strings.js`, the
   `ne:` lines in `public/js/content.js` and the sample answers in
   `public/js/demo-answers.js`.
4. **Logo**: the top bar has a placeholder (`logo-placeholder` in
   `index.html` and `references.html`).

---

## Files

```
server.js                    local web server for `npm start` (static files only, no AI)
public/.htaccess             Apache settings (wasm type, cross-origin isolation)
public/index.html            the calculator: question → answer → receipt → how we estimate → at scale
public/references.html       every source
public/style.css             all styles, organised by section
public/js/ai-worker.js       the AI: loads the model and writes answers, in a Web Worker
public/js/ai.js              the page's side of the AI (load, ask, stop, tokenize)
public/js/config.js          model choice, limits, every coefficient
public/js/calculate.js       the visitor's numbers
public/js/strings.js         interface text, English and Nepali
public/js/content.js         explanations, references, "From one prompt to a data centre"
public/js/demo-answers.js    suggestion buttons and sample answers (English and Nepali)
public/js/chat.js · tokens.js · bill.js · explainer.js · main.js · i18n.js · store.js · kiosk.js
public/js/vendor/            transformers.js 3.8.1 + ONNX Runtime files; js-tiktoken (fallback)
scripts/build-vendor.mjs     rebuilds public/js/vendor (npm install && npm run build:vendor)
```
