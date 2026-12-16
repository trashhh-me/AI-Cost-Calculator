// The visitor's numbers. On this computer: measured seconds × the laptop's
// power, then water and carbon for Nepal's hydropower. In a data centre:
// the same tokens × published per-token estimates, for comparison.
// Every coefficient is in config.js; nothing is hard-coded here.
import { CONFIG } from './config.js';
import * as f from './format.js';

/** Electricity one answer used on this computer, central estimate (Wh). */
export function localWh(turn, watts = CONFIG.device.watts) {
  return ((turn.seconds || 0) * watts) / 3600;
}

/**
 * turns: [{ input, output, seconds }]
 * Returns totals, low/central/high estimates and the data-centre comparison.
 */
export function calculate(turns) {
  const { device, hydroWater, hydroCarbonGPerWh, dataCentre: dc } = CONFIG;
  const input = turns.reduce((s, t) => s + t.input, 0);
  const output = turns.reduce((s, t) => s + t.output, 0);
  const seconds = turns.reduce((s, t) => s + (t.seconds || 0), 0);

  // Bijuli: electricity on this computer
  const wh = {
    low: (seconds * device.lowWatts) / 3600,
    mid: (seconds * device.watts) / 3600,
    high: (seconds * device.highWatts) / 3600,
  };
  // Jal: water at the hydropower plant (0 for run-of-river, up to a reservoir's evaporation)
  const ml = { low: wh.mid * hydroWater.lowMlPerWh, mid: wh.mid * hydroWater.highMlPerWh, high: wh.high * hydroWater.highMlPerWh };
  // Jungle: carbon of hydropower
  const g = { low: wh.low * hydroCarbonGPerWh, mid: wh.mid * hydroCarbonGPerWh, high: wh.high * hydroCarbonGPerWh };

  // The same tokens in a data centre
  const dcWh = input * dc.inputWhPerToken + output * dc.outputWhPerToken;
  const dataCentre = {
    wh: dcWh,
    ml: dcWh * (dc.coolingMlPerWh + dc.generationMlPerWh),
    g: dcWh * dc.gPerWh,
  };

  const devices = new Set(turns.map((t) => t.device));
  return { input, output, total: input + output, seconds, wh, ml, g, dataCentre, devices };
}

/** Everyday comparisons for the central estimate. */
export function comparisons(r) {
  const c = CONFIG.comparisons;
  return {
    phone: `${f.sig((r.wh.mid / c.phoneBatteryWh) * 100, 2)}%`,
    led: f.duration((r.wh.mid * 3600) / c.ledWatts),
    water: waterComparison(r.ml.mid),
    tree: treeTime(r.g.mid),
    dcTree: treeTime(r.dataCentre.g),
  };
}

// How long a mature tree takes to absorb this much CO2.
export function treeTime(g) {
  const gPerSecond = (CONFIG.comparisons.treeKgCO2PerYear * 1000) / (365.25 * 24 * 3600);
  return f.duration(g / gPerSecond);
}

// Drops, teaspoons or fractions of a glass, whichever is meaningful.
// Returns a strings.js key and the value to put in it.
export function waterComparison(ml) {
  const c = CONFIG.comparisons;
  const drops = ml / c.dropMl;
  if (drops < 1) return { value: f.sig(drops, 2), key: 'water.ofDrop' };
  if (drops < 60) return { value: f.sig(drops, 2), key: drops < 1.5 ? 'water.drop' : 'water.drops' };
  const tsp = ml / c.teaspoonMl;
  if (tsp < 15) return { value: f.sig(tsp, 2), key: tsp < 1.5 ? 'water.tsp' : 'water.tsps' };
  const glasses = ml / c.glassMl;
  if (glasses < 1) return { value: `${f.sig(glasses * 100, 2)}%`, key: 'water.ofGlass' };
  return { value: f.sig(glasses, 2), key: 'water.glasses' };
}
