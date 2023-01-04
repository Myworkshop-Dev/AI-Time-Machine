// Web Worker: loads one model and generates text, so the page never freezes.
import { pipeline, TextStreamer } from '@huggingface/transformers'

export type WorkerRequest =
  | { type: 'load'; hfId: string; dtype: string }
  | { type: 'generate'; prompt: string; maxNewTokens: number; temperature: number }

export type WorkerResponse =
  | { type: 'progress'; percent: number }
  | { type: 'ready'; device: string }
  | { type: 'token'; text: string }
  | { type: 'done'; ms: number }
  | { type: 'error'; message: string }

const post = (msg: WorkerResponse) => self.postMessage(msg)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let generator: any = null

async function load(hfId: string, dtype: string) {
  // Track bytes per file so the bar shows overall progress.
  const files = new Map<string, { loaded: number; total: number }>()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const progress_callback = (p: any) => {
    if (p.status !== 'progress' || !p.total) return
    files.set(p.file, { loaded: p.loaded, total: p.total })
    let loaded = 0
    let total = 0
    for (const f of files.values()) {
      loaded += f.loaded
      total += f.total
    }
    post({ type: 'progress', percent: Math.round((loaded / total) * 100) })
  }

  // WebGPU when available, otherwise (or if it fails) WASM.
  const devices = 'gpu' in navigator ? ['webgpu', 'wasm'] : ['wasm']
  let lastError: unknown
  for (const device of devices) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      generator = await (pipeline as any)('text-generation', hfId, {
        dtype,
        device,
        progress_callback,
      })
      post({ type: 'ready', device })
      return
    } catch (e) {
      lastError = e
    }
  }
  throw lastError
}

async function generate(prompt: string, maxNewTokens: number, temperature: number) {
  const streamer = new TextStreamer(generator.tokenizer, {
    skip_prompt: true,
    skip_special_tokens: true,
    callback_function: (text: string) => post({ type: 'token', text }),
  })
  const start = performance.now()
  await generator(prompt, {
    max_new_tokens: maxNewTokens,
    temperature,
    do_sample: temperature > 0,
    streamer,
  })
  post({ type: 'done', ms: performance.now() - start })
}

self.onmessage = async (e: MessageEvent<WorkerRequest>) => {
  const msg = e.data
  try {
    if (msg.type === 'load') await load(msg.hfId, msg.dtype)
    else await generate(msg.prompt, msg.maxNewTokens, msg.temperature)
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? err.message : String(err) })
  }
}
