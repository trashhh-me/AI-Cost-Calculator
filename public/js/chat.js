// The chat. A familiar AI chat screen that streams real answers from an
// open model running in this browser (ai.js), with designed states for
// everything that can happen at a kiosk: empty prompt, the model still
// downloading, streaming, stopped, errors, sample answers and the per-visit
// question limit. Finished turns are kept for the visit (store.js) for the
// bill and the explanations below the chat.
import { CONFIG } from './config.js';
import { PRESETS, SAMPLE_ANSWERS, sampleAnswerFor } from './demo-answers.js';
import { renderMarkdown, plainText } from './markdown.js';
import { int, str, energy, seconds, bytes } from './format.js';
import { countTokens, countConversation } from './tokens.js';
import { loadAI, onAIState, askAI, stopAI } from './ai.js';
import { localWh } from './calculate.js';
import { t, pick, onLangChange } from './i18n.js';
import { getVisit, addTurn, setRemaining } from './store.js';

const $ = (id) => document.getElementById(id);

// Stand-in for an answer stopped before its first word, so the conversation
// sent to the AI stays well formed. Never shown.
const EMPTY_ANSWER = '(The visitor stopped this answer before it began.)';

export function createChat({ onActivity, onTurnComplete }) {
  const app = $('chat-app');
  const form = $('prompt-box');
  const input = $('user-prompt');
  const sendBtn = $('submit-prompt');
  const stopBtn = $('stop-btn');
  const notice = $('chat-notice');
  const list = $('conversation');
  const scroller = $('Chat-Page');
  const charCount = $('char-count');
  const announcer = $('answer-announcer');
  const seeCost = $('see-cost');
  const presetBox = $('presets');

  const maxChars = CONFIG.limits.maxPromptChars;
  input.maxLength = maxChars;

  let remaining = getVisit().remaining;
  let busy = false;
  let current = null; // the answer currently streaming
  let modelLabel = CONFIG.ai.gpu.label;
  let aiPhase = 'idle'; // the model: idle · start · download · warm · ready · failed
  let aiProgress = null; // { loaded, total } while downloading
  let noticeState = null; // { key, vars, kind }, so it can be re-said in another language

  const turns = () => getVisit().turns;

  /* ---------- Template prompts ---------- */
  // Choosing one fills the box (the visitor can still edit it) and closes
  // the list; it is not sent until they press Send.
  function renderPresets() {
    presetBox.replaceChildren();
    for (const p of PRESETS) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'preset-btn';
      b.innerHTML = '<span class="preset-text"></span><span class="preset-kind"></span>';
      b.querySelector('.preset-text').textContent = pick(p.prompt);
      b.querySelector('.preset-kind').textContent = pick(p.kind);
      b.addEventListener('click', () => {
        input.value = pick(p.prompt);
        autoGrow();
        updateCharCount();
        hideNotice();
        input.removeAttribute('aria-invalid');
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      });
      li.append(b);
      presetBox.append(li);
    }
  }

  /* ---------- Composer ---------- */
  function autoGrow() {
    input.style.height = 'auto';
    input.style.height = `${input.scrollHeight}px`;
  }

  function updateCharCount() {
    const n = input.value.length;
    const near = n >= maxChars * 0.8;
    charCount.dataset.near = String(n >= maxChars * 0.95);
    charCount.textContent = near ? `${int(n)} / ${int(maxChars)}` : '';
  }

  input.addEventListener('input', () => {
    autoGrow();
    updateCharCount();
    if (input.value.trim()) {
      input.removeAttribute('aria-invalid');
      if (notice.dataset.kind === 'empty') hideNotice();
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      send(input.value);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    send(input.value);
  });

  stopBtn.addEventListener('click', stop);

  function showNotice(key, vars = {}, kind = 'info') {
    noticeState = { key, vars, kind };
    notice.textContent = t(key, vars);
    notice.dataset.kind = kind;
    notice.hidden = false;
  }
  function hideNotice() {
    noticeState = null;
    notice.hidden = true;
    notice.textContent = '';
    delete notice.dataset.kind;
  }

  function setBusy(on) {
    busy = on;
    sendBtn.disabled = on || remaining <= 0;
    input.disabled = remaining <= 0;
    stopBtn.hidden = !on;
    sendBtn.hidden = on;
  }

  function allUsedNotice() {
    showNotice('allUsed', { n: int(CONFIG.limits.maxQuestionsPerVisit) }, 'info');
  }

  /* ---------- The model's state ---------- */
  async function refreshStatus() {
    setBusy(false);
    if (remaining <= 0 && turns().length) allUsedNotice();
  }

  // What the model is doing, said in the waiting answer and under the box.
  const aiStatus = $('ai-status');
  let aiError = '';
  function aiStatusText() {
    switch (aiPhase) {
      case 'start':
        return t('ai.starting');
      case 'download':
        // Small setup files come first: show a percentage only for the model itself.
        return aiProgress?.total > 50e6
          ? t('ai.downloading', {
              pct: int(Math.floor((aiProgress.loaded / aiProgress.total) * 100)),
              size: bytes(aiProgress.total),
            })
          : t('ai.starting');
      case 'warm':
        return t('ai.warming');
      case 'ready':
        return window.isSecureContext || typeof caches !== 'undefined' ? t('ai.ready') : t('ai.readyHttp');
      case 'failed':
        // Say why, so it can be fixed.
        if (aiError === 'old-browser') return t('ai.failedOld');
        if (!window.isSecureContext) return t('ai.failedHttp');
        return `${t('ai.failed')} (${aiError})`;
      default:
        return '';
    }
  }
  onAIState((s) => {
    aiPhase = s.phase;
    if (s.error) aiError = s.error;
    if (s.phase === 'download') aiProgress = { loaded: s.loaded, total: s.total };
    if (s.label) modelLabel = s.label;
    if (aiStatus) {
      aiStatus.textContent = aiStatusText();
      aiStatus.dataset.phase = s.phase;
    }
    if (current && !current.firstDelta) tick();
  });

  /* ---------- Messages ---------- */
  function scrollToEnd(force = false) {
    // Large screens scroll the conversation box; small screens scroll the page.
    if (getComputedStyle(scroller).overflowY === 'visible') {
      const last = list.lastElementChild;
      if (!last) return;
      const nearBottom = last.getBoundingClientRect().bottom - window.innerHeight < 200;
      if (force || nearBottom) last.scrollIntoView({ block: 'end' });
      return;
    }
    const nearBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 120;
    if (force || nearBottom) scroller.scrollTop = scroller.scrollHeight;
  }

  function addVisitorMessage(text) {
    const el = document.createElement('div');
    el.className = 'message message--visitor';
    el.textContent = text;
    list.append(el);
  }

  // Each answer is headed, quietly, with the model that wrote it.
  function addAnswerShell(n, label = modelLabel) {
    const el = document.createElement('article');
    el.className = 'message message--ai is-streaming';
    el.setAttribute('aria-label', t('answerN', { n: int(n) }));
    el.innerHTML = `
      <p class="answer-from"></p>
      <p class="thinking"></p>
      <div class="answer-body"></div>`;
    el.querySelector('.answer-from').textContent = label;
    list.append(el);
    return el;
  }

  // The finishing touches under an answer: stopped note and the meter line.
  function finishAnswerEl(el, turn) {
    el.classList.remove('is-streaming');
    el.querySelector('.thinking')?.remove();
    if (turn.stopped) {
      const note = document.createElement('p');
      note.className = 'stopped-note';
      note.textContent = t('stopped');
      el.append(note);
    }
    // A small AI makes mistakes: say so, quietly.
    if (turn.live) {
      const warn = document.createElement('p');
      warn.className = 'answer-note';
      warn.textContent = t('answerNote');
      el.append(warn);
    }
    // Meter line: ties this answer to the cost page
    const wh = localWh(turn);
    const meter = document.createElement('p');
    meter.className = 'meter-line';
    meter.innerHTML = `<span>${t('meter', { in: int(turn.input), out: int(turn.output) })}</span><span>~<strong></strong></span>`;
    meter.querySelector('span:last-child strong').textContent = str(energy(wh), 2);
    el.append(meter);
  }

  /** Show every finished turn of this visit (after coming back, or a language change). */
  function renderHistory() {
    list.replaceChildren();
    for (const turn of turns()) {
      addVisitorMessage(turn.question);
      const el = addAnswerShell(turn.number, turn.modelLabel || modelLabel);
      el.querySelector('.answer-body').innerHTML = renderMarkdown(turn.answer);
      finishAnswerEl(el, turn);
    }
    const any = turns().length > 0;
    app.dataset.state = any ? 'chat' : 'start';
    seeCost.hidden = !any;
  }

  /* ---------- Sending ---------- */
  async function send(raw) {
    if (busy) return;
    onActivity?.();
    const text = (raw || '').trim();
    if (!text) {
      input.setAttribute('aria-invalid', 'true');
      showNotice('typeFirst', {}, 'empty');
      input.focus();
      return;
    }
    if (remaining <= 0) {
      allUsedNotice();
      return;
    }
    if (text.length > maxChars) {
      showNotice('tooLong', { n: int(maxChars) }, 'warning');
      return;
    }
    // The AI is not ready (still downloading, or it cannot run here). The
    // suggestions are answered at once from their prepared answers; a typed
    // question waits for the AI, so say so rather than hang.
    const isSuggestion = text in SAMPLE_ANSWERS;
    const useSample = aiPhase !== 'ready' && (isSuggestion || aiPhase === 'failed');
    if (aiPhase !== 'ready' && !useSample) {
      showNotice('ai.notReady', { status: aiStatusText() }, 'info');
      return;
    }

    hideNotice();
    input.removeAttribute('aria-invalid');
    app.dataset.state = 'chat';
    input.value = '';
    autoGrow();
    updateCharCount();
    const number = turns().length + 1;
    addVisitorMessage(text);
    const el = addAnswerShell(number);
    scrollToEnd(true);

    // Everything said so far, then the new question.
    const history = turns().flatMap((tn) => [
      { role: 'user', content: tn.question },
      { role: 'assistant', content: tn.answer.trim() || EMPTY_ANSWER },
    ]);
    const payload = [...history, { role: 'user', content: text }];
    const c = (current = {
      el,
      number,
      text: '',
      live: true,
      reason: null,
      stopped: false,
      usage: null,
      controller: new AbortController(),
      started: performance.now(),
      firstDelta: false,
    });
    setBusy(true);
    tick();
    const timer = setInterval(tick, 100);

    try {
      if (useSample) throw new Error('sample');
      await loadAI();
      if (current !== c) return; // the page was reset for a new visitor
      if (c.stopped) throw new Error('stopped');
      c.el.querySelector('.answer-from').textContent = modelLabel;
      const r = await askAI([{ role: 'system', content: CONFIG.systemPrompt }, ...payload], {
        maxNewTokens: CONFIG.ai.maxNewTokens,
        onDelta: (piece) => {
          if (current !== c) return;
          if (!c.firstDelta) {
            c.firstDelta = true;
            c.el.querySelector('.thinking')?.remove();
          }
          c.text += piece;
          scheduleRender();
        },
      });
      c.usage = {
        live: true,
        input: r.input,
        output: r.output,
        seconds: r.seconds,
        device: r.device,
        model: r.model,
        exact: { input: true, output: true },
      };
    } catch {
      if (current !== c) return; // the page was reset for a new visitor
      if (!c.usage) {
        if (c.stopped) {
          c.usage = await localUsage(payload, c.text, false);
        } else {
          // The model could not run here (no internet for the first
          // download, or an old browser): answer from the sample answers
          // bundled with the page, so the screen is never dead.
          await localSample(text, payload);
        }
      }
    } finally {
      clearInterval(timer);
    }

    if (current === c) {
      remaining = Math.max(0, remaining - 1);
      setRemaining(remaining);
      finishTurn(text);
    }
  }

  // The waiting answer: what the model is doing, or how long it has been thinking.
  function tick() {
    const c = current;
    const p = c?.el.querySelector('.thinking');
    if (!p) return;
    p.textContent =
      aiPhase === 'ready'
        ? t('thinking', { s: seconds((performance.now() - c.started) / 1000) })
        : aiStatusText() || t('thinking', { s: seconds((performance.now() - c.started) / 1000) });
  }

  // Token counts when the model did not report them (a stopped or sample answer).
  async function localUsage(payload, answer, isLive = false) {
    const input = await countConversation(CONFIG.systemPrompt, payload);
    const output = await countTokens(answer);
    return {
      live: isLive,
      input,
      output,
      // No time was measured: assume the model's usual pace.
      seconds: output / CONFIG.device.tokensPerSecond,
      device: 'estimate',
      exact: { input: false, output: false },
    };
  }

  let renderQueued = false;
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => {
      renderQueued = false;
      renderAnswer();
      scrollToEnd();
    });
  }
  function renderAnswer() {
    if (!current) return;
    current.el.querySelector('.answer-body').innerHTML = renderMarkdown(current.text);
  }

  // Last resort when the model cannot run: stream a bundled sample.
  async function localSample(question, payload) {
    const c = current;
    c.live = false;
    c.reason = 'offline';
    c.el.querySelector('.answer-from').textContent = t('sampleLabel');
    const answer = sampleAnswerFor(question);
    const pieces = answer.match(/\S+\s*/g) || [];
    await new Promise((r) => setTimeout(r, 600));
    c.el.querySelector('.thinking')?.remove();
    for (const p of pieces) {
      if (c.stopped || c.controller.signal.aborted) break;
      c.text += p;
      scheduleRender();
      await new Promise((r) => setTimeout(r, 25));
    }
    c.usage = await localUsage(payload, c.text, false);
  }

  // Stop: the model finishes the word it is on; what it wrote is kept.
  function stop() {
    if (!current || current.stopped) return;
    current.stopped = true;
    current.controller.abort();
    stopAI();
  }

  function finishTurn(question) {
    const c = current;
    current = null;
    renderQueued = false;
    c.el.querySelector('.answer-body').innerHTML = renderMarkdown(c.text);

    const usage = c.usage || { input: 0, output: 0, seconds: 0, exact: { input: false, output: false }, live: false };
    const turn = {
      number: c.number,
      question,
      answer: c.text,
      input: usage.input,
      output: usage.output,
      seconds: usage.seconds || 0, // how long this computer worked on the answer
      device: usage.device || 'estimate', // webgpu (graphics chip) · wasm (processor) · estimate
      exact: usage.exact,
      live: !!usage.live,
      reason: c.reason,
      stopped: c.stopped,
      model: usage.model,
      modelLabel: c.live ? modelLabel : t('sampleLabel'),
    };
    finishAnswerEl(c.el, turn);
    addTurn(turn, remaining);
    onTurnComplete?.(turn);

    announcer.textContent = `${t('answerComplete')} ${plainText(c.text)}`;
    setBusy(false);
    seeCost.hidden = false;
    if (remaining <= 0) allUsedNotice();
    else input.focus({ preventScroll: true });
    scrollToEnd(true);
  }

  /* ---------- Reset (new visitor) ---------- */
  function reset() {
    if (current) {
      current.controller.abort();
      stopAI();
      current = null;
    }
    list.replaceChildren();
    announcer.textContent = '';
    input.value = '';
    input.removeAttribute('aria-invalid');
    autoGrow();
    updateCharCount();
    hideNotice();
    seeCost.hidden = true;
    app.dataset.state = 'start';
    remaining = getVisit().remaining;
    setBusy(false);
    return refreshStatus();
  }

  function hasContent() {
    return turns().length > 0 || !!current || input.value.length > 0;
  }

  // Another language: everything this file wrote is written again.
  onLangChange(() => {
    renderPresets();
    if (aiStatus) aiStatus.textContent = aiStatusText();
    if (noticeState) showNotice(noticeState.key, noticeState.vars, noticeState.kind);
    if (!busy) renderHistory();
  });

  renderPresets();
  renderHistory();
  refreshStatus();
  if (turns().length) scrollToEnd(true);

  return { reset, hasContent, isBusy: () => busy, focus: () => input.focus() };
}
