// "How do we estimate this?": one fold-out block per reading (Bijuli,
// Jal, Jungle), each with a plain explanation, the sum with the visitor's
// own measured time, the same answer in a data centre, and the sources.
import { CONFIG } from './config.js';
import { STEPS, SCALE } from './content.js';
import { cite } from './references.js';
import { t, pick } from './i18n.js';
import * as f from './format.js';
import { comparisons } from './calculate.js';

/** The readings shown on this page, in order. */
export const SHOWN = ['electricity', 'water', 'carbon'];

const co2 = (g) => `${f.str(f.carbon(g))} CO₂e`;

// One line of a sum: the working on the left, the result on the right.
const line = (expr, value = '', cls = '') =>
  `<p class="calc-line ${cls}"><span>${expr}</span><span class="calc-value">${value}</span></p>`;
const wh = (n) => `${f.sig(n, 3)} Wh`;

function calculation(key, r) {
  const { device, hydroWater, hydroCarbonGPerWh } = CONFIG;
  switch (key) {
    case 'electricity':
      return (
        line(t('calc.time', { s: f.seconds(r.seconds), w: f.num(device.watts) })) +
        line('=', `${wh(r.wh.mid)} (${f.str(f.energy(r.wh.mid))})`, 'calc-total')
      );
    case 'water':
      return (
        line(t('calc.water', { wh: f.sig(r.wh.mid, 3), lo: f.num(hydroWater.lowMlPerWh), hi: f.num(hydroWater.highMlPerWh) })) +
        line('=', `${t('upTo')} ${f.str(f.water(r.ml.mid))}`, 'calc-total')
      );
    case 'carbon':
      return (
        line(t('calc.carbon', { wh: f.sig(r.wh.mid, 3), k: f.num(hydroCarbonGPerWh) })) +
        line('=', co2(r.g.mid), 'calc-total')
      );
    default:
      return '';
  }
}

// The range, an everyday comparison, and the same answer in a data centre.
function extras(key, r) {
  const c = comparisons(r);
  const dc = r.dataCentre;
  if (key === 'electricity')
    return {
      range: t('range', { r: f.range(f.energy, r.wh.low, r.wh.high) }),
      compare: `${t('analogy.phone', { v: c.phone })} · ${t('analogy.led', { v: c.led })}`,
      dc: t('dc.electricity', { v: f.str(f.energy(dc.wh)) }),
    };
  if (key === 'water')
    return {
      range: t('range', { r: f.range(f.water, r.ml.low, r.ml.high) }),
      compare: t(c.water.key, { v: c.water.value }),
      dc: t('dc.water', { v: f.str(f.water(dc.ml)) }),
    };
  return {
    range: t('range', { r: f.range(f.carbon, r.g.low, r.g.high) }),
    compare: t('analogy.tree', { v: c.tree }),
    dc: t('dc.carbon', { v: `${f.str(f.carbon(dc.g))} CO₂e`, tree: c.dcTree }),
  };
}

/** Write each fold-out block in the current language, with the visitor's numbers. */
export function fillExplainer(r) {
  // The result shown on the right of each step's bar
  document.getElementById('value-text').textContent = `${f.int(r.total)} ${t('tokens')}`;
  document.getElementById('value-electricity').textContent = f.str(f.energy(r.wh.mid));
  document.getElementById('value-water').textContent = `≤ ${f.str(f.water(r.ml.mid))}`;
  document.getElementById('value-carbon').textContent = co2(r.g.mid);

  for (const key of SHOWN) {
    const step = STEPS.find((s) => s.key === key);
    const body = document.querySelector(`[data-est="${key}"] .est-body`);
    const x = extras(key, r);
    body.innerHTML = `
      <div class="est-text">
        <p>${pick(step.body)}</p>
        <p class="source"><strong>${t('sourceLabel')}:</strong> ${cite(pick(step.source))}</p>
      </div>
      <div class="your-numbers">
        <p class="working-label">${t('workingLabel')}</p>
        <div class="calc">${calculation(key, r)}</div>
        <p class="est-range">${x.range}</p>
        <p class="est-compare">${x.compare}</p>
        <p class="est-dc">${x.dc}</p>
      </div>`;
  }
}

// ChatGPT alone gets about 2.5 billion prompts a day (OpenAI, July 2025).
const PROMPTS_PER_DAY = 2.5e9;

/** "From one prompt to a data centre": the visitor's prompt scaled up, then study figures. */
export function fillScale(r) {
  const dc = r.dataCentre;
  const n = PROMPTS_PER_DAY;
  const big = (label, value) => `<div class="scale-figure"><strong>${value}</strong><span>${label}</span></div>`;
  document.getElementById('scale-intro').textContent = pick(SCALE.intro);
  document.getElementById('scale-yours').innerHTML = `
    <p class="scale-step">${t('scale.one', { v: f.str(f.energy(dc.wh)) })}</p>
    <p class="scale-step">${t('scale.times', { n: t('n.2_5bn'), cite: cite('{{ref:openai-usage-2025}}') })}</p>
    <div class="scale-figures">
      ${big(t('scale.perDayElectricity'), f.str(f.energy(dc.wh * n)))}
      ${big(t('scale.perDayWater'), f.str(f.water(dc.ml * n)))}
      ${big(t('scale.perDayCarbon'), `${f.str(f.carbon(dc.g * n))} CO₂e`)}
    </div>`;
  document.getElementById('scale-studies').innerHTML = SCALE.studies
    .map((s) => `<div class="scale-study"><strong>${pick(s.figure)}</strong><p>${cite(pick(s.text))}</p></div>`)
    .join('');
  document.getElementById('scale-note').textContent = pick(SCALE.note);
}

/** References cited only at runtime (none on this page). */
export function runtimeCitations() {
  return [];
}
