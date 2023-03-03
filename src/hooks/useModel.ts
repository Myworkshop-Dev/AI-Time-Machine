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

export function useModels(models: ModelInfo[]) {
  const [states, setStates] = useState<Record<string, ModelState>>(() =>
    Object.fromEntries(models.map((m) => [m.id, initial])),
  )
  const [busy, setBusy] = useState(false)
  const slots = useRef(new Map<string, Slot>())

  useEffect(() => {
    const map = slots.current
    return () => {
      map.forEach((s) => s.worker.terminate())
      map.clear()
    }
  }, [])

  const patch = useCallback(
    (id: string, fn: (s: ModelState) => Partial<ModelState>) =>
      setStates((all) => ({ ...all, [id]: { ...all[id], ...fn(all[id]) } })),
    [],
  )


  return { states, busy, loadAll, generateAll }
}
