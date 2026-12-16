// The AI, running on this computer: an open-weight model (Qwen 2.5) loaded
// into the browser with transformers.js. No API key and no AI server: the
// model files are downloaded once from Hugging Face, kept in the browser's
// cache, and every answer is worked out on this machine. Runs in a Web
// Worker so the page stays responsive while the model thinks.
//
// Messages in:  load · tokenize · generate · stop
// Messages out: status · ready · tokens · delta · done · error
import {
  AutoTokenizer,
  AutoModelForCausalLM,
  TextStreamer,
  InterruptableStoppingCriteria,
  env,
} from './vendor/transformers/transformers.min.js';
import { CONFIG } from './config.js';

// The runtime's own files are bundled with the page (no CDN).
env.allowLocalModels = false;
// The browser's cache keeps the model between visits. Pages served over
// plain http have no cache: the model still runs, but downloads each time.
env.useBrowserCache = typeof caches !== 'undefined';
env.backends.onnx.wasm.wasmPaths = new URL('./vendor/transformers/', import.meta.url).href;

let tokenizer = null;
let model = null;
let choice = null; // { model, dtype, device, label }
let loading = null;
const stopper = new InterruptableStoppingCriteria();

// The fast path needs WebGPU (the graphics chip); without it the smaller
// model runs on the processor.
async function pickModel(prefer = CONFIG.ai.prefer) {
  const { gpu, cpu } = CONFIG.ai;
  if (prefer !== 'gpu') return { ...cpu, device: 'wasm' };
  try {
    const adapter = await navigator.gpu?.requestAdapter();
    if (adapter) {
      const f16 = adapter.features.has('shader-f16');
      return { ...gpu, dtype: f16 ? gpu.dtype : gpu.dtypeNoF16, device: 'webgpu' };
    }
  } catch {
    /* no WebGPU */
  }
  return { ...cpu, device: 'wasm' };
}

// Download progress across all the model's files, as one fraction.
function progressReporter() {
  const files = new Map();
  return (p) => {
    if (p.status === 'progress' && p.total) {
      files.set(p.file, { loaded: p.loaded, total: p.total });
      let loaded = 0;
      let total = 0;
      for (const f of files.values()) {
        loaded += f.loaded;
        total += f.total;
      }
      self.postMessage({ type: 'status', phase: 'download', loaded, total });
    }
  };
}

async function loadTokenizer(id) {
  tokenizer ||= await AutoTokenizer.from_pretrained(id);
  return tokenizer;
}

async function load(prefer) {
  choice = await pickModel(prefer);
  self.postMessage({ type: 'status', phase: 'start', label: choice.label, device: choice.device });
  await loadTokenizer(choice.model);
  const progress_callback = progressReporter();
  try {
    model = await AutoModelForCausalLM.from_pretrained(choice.model, {
      dtype: choice.dtype,
      device: choice.device,
      progress_callback,
    });
  } catch (err) {
    if (choice.device !== 'webgpu') throw err;
    // WebGPU was offered but failed: fall back to the processor.
    const { cpu } = CONFIG.ai;
    choice = { ...cpu, device: 'wasm' };
    self.postMessage({ type: 'status', phase: 'start', label: choice.label, device: choice.device });
    tokenizer = null;
    await loadTokenizer(choice.model);
    model = await AutoModelForCausalLM.from_pretrained(choice.model, {
      dtype: choice.dtype,
      device: choice.device,
      progress_callback: progressReporter(),
    });
  }
  self.postMessage({ type: 'status', phase: 'warm' });
  // A one-token warm-up compiles the model, so the first answer starts sooner.
  const warm = tokenizer('Hi', { return_tensors: 'pt' });
  await model.generate({ ...warm, max_new_tokens: 1 });
  self.postMessage({ type: 'ready', label: choice.label, device: choice.device, model: choice.model });
}

// The text cut into the model's own tokens. Pieces that split a character
// (some Nepali letters, emoji) are joined so nothing shows as "�".
function split(text) {
  const ids = tokenizer.encode(text, { add_special_tokens: false });
  const pieces = [];
  let pending = [];
  for (const id of ids) {
    pending.push(id);
    const s = tokenizer.decode(pending);
    if (s.includes('�') && pending.length < 4) continue;
    pieces.push(s);
    pending = [];
  }
  if (pending.length) pieces.push(tokenizer.decode(pending));
  return pieces;
}

async function generate({ id, messages, maxNewTokens }) {
  stopper.reset();
  const inputs = tokenizer.apply_chat_template(messages, {
    add_generation_prompt: true,
    return_dict: true,
  });
  const inputCount = inputs.input_ids.dims[1];
  const streamer = new TextStreamer(tokenizer, {
    skip_prompt: true,
    skip_special_tokens: true,
    callback_function: (text) => self.postMessage({ type: 'delta', id, text }),
  });
  const started = performance.now();
  const out = await model.generate({
    ...inputs,
    max_new_tokens: maxNewTokens,
    do_sample: false,
    repetition_penalty: 1.1,
    streamer,
    stopping_criteria: stopper,
  });
  const seconds = (performance.now() - started) / 1000;
  const outputCount = Math.max(0, out.dims[1] - inputCount);
  self.postMessage({
    type: 'done',
    id,
    input: inputCount,
    output: outputCount,
    seconds,
    device: choice.device,
    model: choice.model,
    label: choice.label,
  });
}

self.addEventListener('message', async ({ data }) => {
  try {
    switch (data.type) {
      case 'load':
        loading ||= load(data.prefer).catch((err) => {
          loading = null; // a later question can try again
          throw err;
        });
        await loading;
        break;
      case 'tokenize': {
        // The tokenizer is small: it can cut text before the model has loaded.
        if (!tokenizer) await loadTokenizer((choice || (await pickModel(data.prefer))).model);
        self.postMessage({ type: 'tokens', id: data.id, pieces: split(data.text) });
        break;
      }
      case 'generate':
        if (!loading) throw new Error('The AI is not loaded.');
        await loading;
        await generate(data);
        break;
      case 'stop':
        stopper.interrupt();
        break;
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: data.id, phase: data.type, message: String(err?.message || err) });
  }
});
