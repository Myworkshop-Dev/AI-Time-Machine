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
