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
