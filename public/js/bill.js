// The bill: a thermal-paper receipt. Bijuli (electricity), Jal (water) and
// Jungle (carbon) for this computer, from the measured time and the
// coefficients in config.js, then the same answer in a data centre for
// comparison. Printed with a short paper-feed animation when it appears.
import { escapeHTML } from './markdown.js';
import * as f from './format.js';
import { t } from './i18n.js';
import { comparisons } from './calculate.js';

const $ = (id) => document.getElementById(id);
let printedVersion = -1;
let version = 0;

const line = (label, value, { id = '', cls = '', sub = '', resource = '' } = {}) => `
  <div class="receipt-line ${cls}"${resource ? ` data-resource="${resource}"` : ''}>
    <span${resource ? ' class="receipt-resource"' : ''}>${label}</span>
    <strong${id ? ` id="${id}"` : ''}>${value}</strong>
    ${sub ? `<span class="receipt-sub">${sub}</span>` : ''}
  </div>`;

export function renderReceipt(turns, r) {
  version++;
  const c = comparisons(r);
  const question = turns[turns.length - 1]?.question || '';
  const short = question.length > 60 ? `${question.slice(0, 57)}…` : question;
  const dc = r.dataCentre;

  $('thermal-receipt').innerHTML = `
    <header class="receipt-header">
      <h3>${t('billTitle')}</h3>
      <p>${escapeHTML(f.dateTime())}</p>
      <p class="receipt-question">“${escapeHTML(short)}”</p>
    </header>
    <hr class="receipt-divider">
    ${line(t('tokensInOut'), `${f.int(r.input)} / ${f.int(r.output)}`)}
    ${line(t('timeOnComputer'), t('nSeconds', { s: f.seconds(r.seconds) }))}
    <hr class="receipt-divider">
    ${line(t('r.bijuli'), f.str(f.energy(r.wh.mid)), { id: 'receipt-wh', resource: 'electricity', sub: t('analogy.led', { v: c.led }) })}
    ${line(t('r.jal'), `≤ ${f.str(f.water(r.ml.mid))}`, { id: 'receipt-ml', resource: 'water', sub: t(c.water.key, { v: c.water.value }) })}
    ${line(t('r.jungle'), `${f.str(f.carbon(r.g.mid))} CO₂e`, { id: 'receipt-co2', resource: 'carbon', sub: t('analogy.tree', { v: c.tree }) })}
    <hr class="receipt-divider">
    <p class="receipt-compare-title">${t('r.dcTitle')}</p>
    ${line(t('electricity'), f.str(f.energy(dc.wh)), { cls: 'receipt-line--dc' })}
    ${line(t('water'), f.str(f.water(dc.ml)), { cls: 'receipt-line--dc' })}
    ${line(t('carbon'), `${f.str(f.carbon(dc.g))} CO₂e`, { cls: 'receipt-line--dc' })}
    <hr class="receipt-divider">
    <footer class="receipt-footer">
      <p>${t('receiptFoot')}</p>
    </footer>`;

  // The small receipt in the card under the answer
  $('mini-electricity').textContent = f.str(f.energy(r.wh.mid));
  $('mini-water').textContent = `≤ ${f.str(f.water(r.ml.mid))}`;
  $('mini-carbon').textContent = `${f.str(f.carbon(r.g.mid))} CO₂e`;
}

/** Print the receipt (paper feed) once per new bill, when it is on screen. */
export function initPrinting() {
  const receipt = $('thermal-receipt');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting || printedVersion === version) continue;
        printedVersion = version;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        receipt.classList.remove('is-printing');
        void receipt.offsetWidth; // restart the animation
        receipt.classList.add('is-printing');
      }
    },
    { threshold: 0.2 },
  );
  io.observe($('bill'));
}

export function clearReceipt() {
  $('thermal-receipt').replaceChildren();
  $('thermal-receipt').classList.remove('is-printing');
  printedVersion = -1;
}
