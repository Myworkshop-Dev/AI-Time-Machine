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

// One worker per model. Models run one after another to save memory/CPU.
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

  const send = useCallback(
    (id: string, msg: WorkerRequest) =>
      new Promise<void>((resolve, reject) => {
        let slot = slots.current.get(id)
        if (!slot) {
          const worker = new Worker(new URL('../worker.ts', import.meta.url), { type: 'module' })
          const s: Slot = { worker, loaded: false, waiter: null }
          const fail = (message: string) => {
            patch(id, () => ({ status: 'error', error: message }))
            s.waiter?.reject(new Error(message))
          }
          worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
            const m = e.data
            if (m.type === 'progress') patch(id, () => ({ progress: m.percent }))
            else if (m.type === 'token') patch(id, (st) => ({ output: st.output + m.text }))
            else if (m.type === 'ready') {
              s.loaded = true
              patch(id, () => ({ status: 'ready', progress: 100, device: m.device }))
              s.waiter?.resolve()
            } else if (m.type === 'done') {
              patch(id, () => ({ status: 'done', ms: m.ms }))
              s.waiter?.resolve()
            } else fail(m.message)
          }
          worker.onerror = (e) => fail(e.message || 'Worker crashed')
          slots.current.set(id, s)
          slot = s
        }
        slot.waiter = { resolve, reject }
        slot.worker.postMessage(msg)
      }),
    [patch],
  )

  const loadOne = useCallback(
    async (m: ModelInfo) => {
      if (slots.current.get(m.id)?.loaded) return
      patch(m.id, () => ({ status: 'loading', error: null }))
      await send(m.id, { type: 'load', hfId: m.hfId, dtype: m.dtype })
    },
    [patch, send],
  )

  // Runs `step` for each model in order; one failure does not stop the rest.
  const forEachModel = useCallback(
    async (step: (m: ModelInfo) => Promise<void>) => {
      setBusy(true)
      for (const m of models) {
        try {
          await step(m)
        } catch {
          // Error is already shown on that model's card.
        }
      }
      setBusy(false)
    },
    [models],
  )

  const loadAll = useCallback(() => forEachModel(loadOne), [forEachModel, loadOne])

  const generateAll = useCallback(
    (prompt: string, maxNewTokens: number, temperature: number) => {
      // Clear old answers on every card first.
      for (const m of models) patch(m.id, () => ({ output: '', ms: null }))
      return forEachModel(async (m) => {
        await loadOne(m)
        patch(m.id, () => ({ status: 'generating', output: '', ms: null, error: null }))
        await send(m.id, { type: 'generate', prompt, maxNewTokens, temperature })
      })
    },
    [models, patch, forEachModel, loadOne, send],
  )

  return { states, busy, loadAll, generateAll }
}
