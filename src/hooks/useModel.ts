import { useCallback, useEffect, useRef, useState } from 'react'
import type { ModelInfo } from '../models'
import type { WorkerRequest, WorkerResponse } from '../worker'

export type Status = 'idle' | 'loading' | 'ready' | 'generating' | 'done' | 'error'

export interface ModelState {
  status: Status
  progress: number // 0-100 download progress
  output: string
  ms: number | null
  device: string | null
  error: string | null
}

const initial: ModelState = {
  status: 'idle',
  progress: 0,
  output: '',
  ms: null,
  device: null,
  error: null,
}

interface Slot {
  worker: Worker
  loaded: boolean
  // Resolves when the current load/generate step finishes.
  waiter: { resolve: () => void; reject: (e: Error) => void } | null
}

