// Web Worker: loads one model and generates text, so the page never freezes.
import { pipeline, TextStreamer } from '@huggingface/transformers'

export type WorkerRequest =
  | { type: 'load'; hfId: string; dtype: string }
  | { type: 'generate'; prompt: string; maxNewTokens: number; temperature: number }

