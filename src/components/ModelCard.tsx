import { useState } from 'react'
import type { ModelInfo } from '../models'
import type { ModelState } from '../hooks/useModel'

interface Props {
  model: ModelInfo
  state: ModelState
  prompt: string // the prompt that was sent, shown before the output
  big?: boolean // presentation mode: huge text for the projector
}

// Turn a technical error into something a student can understand.
function friendlyError(error: string | null): string {
  const e = (error ?? '').toLowerCase()
  if (/fetch|network|load failed|404|http/.test(e))
    return 'Could not download this model. Check the internet connection and try again.'
  if (/memory|alloc|oom|out of bounds|too large/.test(e))
    return 'This device does not have enough memory for this model. Try closing other tabs.'
  return 'This model could not run on this device.'
}

export default function ModelCard({ model, state, prompt, big }: Props) {
  const { status, progress, output, ms, device, error } = state
  const busy = status === 'generating'
  const [showFact, setShowFact] = useState(false)

  return (
    <div className={`flex flex-col rounded-2xl border-2 p-5 shadow-sm ${model.color}`}>
      <div className={`font-black ${big ? 'text-7xl' : 'text-5xl'}`}>{model.year}</div>
      <div className={`mt-1 font-bold ${big ? 'text-3xl' : 'text-xl'}`}>{model.name}</div>
      <div className={`opacity-70 ${big ? 'text-lg' : 'text-sm'}`}>
        {model.company} · {model.size} parameters
      </div>

      <div
        className={`mt-4 min-h-32 flex-1 leading-relaxed whitespace-pre-wrap ${big ? 'text-3xl' : 'text-lg'}`}
      >
        {status === 'idle' && <span className="opacity-50">Waiting for a sentence…</span>}

        {status === 'loading' && (
          <div>
            <div className="mb-2 text-base">
              Loading {model.year} brain… {progress}%
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full rounded-full bg-current transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {status === 'ready' && <span className="opacity-50">Ready!</span>}

        {(busy || status === 'done') && (
          <p>
            <span className="opacity-50">{prompt}</span>
            <span className="font-medium">{output}</span>
            {busy && <span className="animate-pulse">▌</span>}
          </p>
        )}

        {status === 'error' && (
          <div className="rounded-lg bg-red-100 p-3 text-base text-red-800">
            😵 {friendlyError(error)}
            <details className="mt-1 text-xs opacity-70">
              <summary className="cursor-pointer">Technical details</summary>
              <span className="break-words">{error}</span>
            </details>
          </div>
        )}
      </div>

      {showFact && model.funFact && (
        <div className={`mt-3 rounded-lg bg-white/70 p-3 ${big ? 'text-xl' : 'text-base'}`}>
          💡 {model.funFact}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="opacity-70">
          {ms !== null && <>⏱ {(ms / 1000).toFixed(1)}s</>}
          {device && <span className="ml-2">({device})</span>}
        </span>
        {model.funFact && (
          <button
            type="button"
            onClick={() => setShowFact((v) => !v)}
            className="rounded-full bg-white/70 px-3 py-1 font-semibold hover:bg-white"
          >
            💡 Fun fact
          </button>
        )}
      </div>
    </div>
  )
}
