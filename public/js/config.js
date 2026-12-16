/*
 * AI Cost Calculator: exhibit configuration
 * ------------------------------------------------------------------
 * Read by the browser (and the AI worker). There is no API key anywhere:
 * the AI is an open model that runs inside the browser on this computer.
 *
 * Every number has a comment naming its source and date. Full citations
 * are in js/content.js (REFERENCES) and appear on the References page.
 * Items marked ASSUMPTION are stated choices, not published figures.
 */

export const CONFIG = {
  /* ---------------- The AI: an open model running in the browser ----------------
   * The model is downloaded once from Hugging Face (then kept in the
   * browser's cache) and runs on this computer.
   *   cpu: the default. Runs on the processor in any modern browser.
   *        Smaller; about 0.5 GB to download. The most reliable choice.
   *   gpu: bigger and better answers, about 1.2 GB, but needs WebGPU (a
   *        recent Chrome or Edge with a capable graphics chip). Try it with
   *        ?ai=gpu in the address, or set prefer: 'gpu' below.
   * Both are Qwen 2.5 Instruct by Alibaba (Apache 2.0 licence), converted
   * for the browser by the Hugging Face "onnx-community".
   */
  ai: {
    prefer: 'cpu',
    gpu: {
      model: 'onnx-community/Qwen2.5-1.5B-Instruct',
      dtype: 'q4f16', // 4-bit weights, 16-bit maths: about 1.2 GB
      dtypeNoF16: 'q4', // for graphics chips without 16-bit support: about 1.7 GB
      label: 'Qwen 2.5 1.5B · running on this computer',
    },
    cpu: {
      model: 'onnx-community/Qwen2.5-0.5B-Instruct',
      dtype: 'q8', // 8-bit weights: about 0.5 GB
      label: 'Qwen 2.5 0.5B · running on this computer',
    },
    maxNewTokens: 400, // per answer; keeps answers quick on an ordinary laptop
  },

  limits: {
    maxQuestionsPerVisit: 3, // per visitor, then the bill
    maxPromptChars: 2000, // per message
  },

  /* ---------------- System prompt ----------------
   * Kept short on purpose: these instructions are sent with every question,
   * so every word here is added to each visitor's input tokens. */
  systemPrompt:
    'You are a small AI running on a laptop at a public forum in Patan, Nepal. ' +
    'Answer briefly in plain words, in the language of the question. ' +
    'Decline anything unsuitable for families.',

  /* ---------------- Kiosk behaviour ---------------- */

  kiosk: {
    idleSeconds: 90, // no interaction, then "Still there?"
    countdownSeconds: 15, // then everything resets
  },

  /* ================= What this answer used, ON THIS COMPUTER =================
   * Measured, not guessed: the AI reports how many seconds it worked on each
   * answer. Electricity = seconds × the computer's power while working.
   */
  device: {
    // ASSUMPTION: a laptop working hard (processor or graphics chip busy)
    // draws about 30 W; light laptops 15 W, gaming laptops 60 W or more.
    watts: 30,
    lowWatts: 15,
    highWatts: 60,
    // Used only for answers with no measured time (sample answers).
    tokensPerSecond: 8,
  },

  // Jal: water to make the electricity. Nepal's electricity is almost all
  // hydropower. Run-of-river plants (most of Nepal's) return the river's
  // water; reservoirs lose some to evaporation. Macknick et al. (NREL),
  // 2012: median for hydropower 4,491 gallons per MWh = 17 L per kWh.
  // So the low estimate is 0 (run-of-river) and the high one 17 mL per Wh.
  hydroWater: {
    lowMlPerWh: 0,
    highMlPerWh: 17,
  },

  // Jungle: carbon. Hydropower's life-cycle emissions (building the dam,
  // concrete, reservoir): IPCC AR5 (2014) Annex III median 24 g CO2e per
  // kWh = 0.024 g per Wh.
  hydroCarbonGPerWh: 0.024,

  /* ================= The same answer IN A DATA CENTRE =================
   * For comparison: what a large AI in a data centre would use for the same
   * number of tokens.
   *
   * Energy per token, central estimate (Epoch AI, February 2025):
   *   - A typical query with ~500 output tokens uses about 0.3 Wh.
   *     So output: 0.3 Wh / 500 = 0.0006 Wh per output token.
   *   - A query with ~10,000 input tokens uses about 2.5 Wh.
   *     So input: (2.5 - 0.3) Wh / 10,000 = 0.00022 Wh per input token.
   */
  dataCentre: {
    inputWhPerToken: 0.00022, // Epoch AI, Feb 2025 (derived as above)
    outputWhPerToken: 0.0006, // Epoch AI, Feb 2025 (derived as above)
    // Water: Google, Aug 2025, on-site cooling 1.15 L/kWh, plus Li et al.
    // (2023/2025), US average water to generate electricity 3.142 L/kWh.
    coolingMlPerWh: 1.15,
    generationMlPerWh: 3.142,
    // Carbon: world-average grid 458 g CO2e per kWh (Ember, 2026).
    gPerWh: 0.458,
  },

  /* ---------------- Everyday comparisons ---------------- */
  comparisons: {
    // ASSUMPTION: a typical smartphone battery, ~4,000 mAh at 3.85 V = about 15 Wh.
    phoneBatteryWh: 15,
    // ASSUMPTION: a common household LED bulb, 9 W (about as bright as an old 60 W bulb).
    ledWatts: 9,
    // ASSUMPTION: one drop = 0.05 mL (the common 20 drops per mL convention).
    dropMl: 0.05,
    // US customary teaspoon = 4.93 mL (definition).
    teaspoonMl: 4.93,
    // ASSUMPTION: one drinking glass = 250 mL.
    glassMl: 250,
    // A mature tree absorbs about 22 kg of CO2 a year (European Environment Agency).
    treeKgCO2PerYear: 22,
  },
};
