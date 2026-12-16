// The page's side of the AI: starts the model in a Web Worker
// (ai-worker.js), passes questions to it and answers back.
// One shared instance for the chat and the tokens lesson.

let worker = null;
let nextId = 1;
const pending = new Map(); // id -> { resolve, reject, onDelta }
const listeners = new Set();
let state = { phase: 'idle' }; // idle · start · download · warm · ready · failed
let readyPromise = null;
// ?ai=gpu in the address tries the bigger model on the graphics chip;
// ?ai=cpu forces the smaller one (the default, see config.js).
const prefer = new URLSearchParams(location.search).get('ai') || undefined;

function setState(next) {
  state = { ...state, ...next };
  for (const fn of listeners) fn(state);
}

function start() {
  if (worker) return;
  if (typeof WebAssembly === 'undefined' || typeof Worker === 'undefined') {
    setState({ phase: 'failed', error: 'old-browser' });
    return;
  }
  worker = new Worker(new URL('./ai-worker.js', import.meta.url), { type: 'module' });
  worker.addEventListener('message', ({ data }) => {
    const job = data.id ? pending.get(data.id) : null;
    switch (data.type) {
      case 'status':
        setState(data);
        break;
      case 'ready':
        setState({ phase: 'ready', label: data.label, device: data.device, model: data.model });
        break;
      case 'tokens':
        pending.delete(data.id);
        job?.resolve(data.pieces);
        break;
      case 'delta':
        job?.onDelta?.(data.text);
        break;
      case 'done':
        pending.delete(data.id);
        job?.resolve(data);
        break;
      case 'error':
        if (job) {
          pending.delete(data.id);
          job.reject(new Error(data.message));
        } else {
          setState({ phase: 'failed', error: data.message });
        }
        break;
    }
  });
  worker.addEventListener('error', (e) => setState({ phase: 'failed', error: e.message }));
}

function request(message, extra = {}) {
  start();
  if (!worker) return Promise.reject(new Error(state.error));
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject, ...extra });
    worker.postMessage({ ...message, id });
  });
}

/** Start downloading and preparing the model (once). Resolves when it can answer. */
export function loadAI() {
  if (readyPromise) return readyPromise;
  start();
  if (!worker) return Promise.reject(new Error(state.error));
  readyPromise = new Promise((resolve, reject) => {
    const check = (s) => {
      if (s.phase === 'ready') {
        listeners.delete(check);
        resolve(s);
      } else if (s.phase === 'failed') {
        listeners.delete(check);
        readyPromise = null; // a later question can try again
        reject(new Error(s.error));
      }
    };
    listeners.add(check);
  });
  setState({ phase: 'start' });
  // ?ai=cpu in the address forces the smaller model (for slow graphics chips).
  worker.postMessage({ type: 'load', prefer });
  return readyPromise;
}

/** Follow the model's state: loading progress, ready, failed. */
export function onAIState(fn) {
  listeners.add(fn);
  fn(state);
  return () => listeners.delete(fn);
}

export const aiState = () => state;

/** Ask the model. onDelta gets each new piece of text as it is written. */
export function askAI(messages, { maxNewTokens, onDelta }) {
  return request({ type: 'generate', messages, maxNewTokens }, { onDelta });
}

/** Stop the answer being written; the words so far are kept. */
export function stopAI() {
  worker?.postMessage({ type: 'stop' });
}

/** The text cut into the model's own tokens. */
export function tokenizeAI(text) {
  if (!worker && state.phase === 'failed') return Promise.reject(new Error(state.error));
  return request({ type: 'tokenize', text, prefer });
}
