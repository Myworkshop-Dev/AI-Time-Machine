import type { ModelInfo } from '../models'
import type { ModelState } from '../hooks/useModel'

interface Props {
  model: ModelInfo
  state: ModelState
  prompt: string // the prompt that was sent, shown before the output
  big?: boolean // presentation mode: huge text for the projector
}

export default function ModelCard({ model, state, prompt, big }: Props) {
  const { status, progress, output, ms, device, error } = state
  const busy = status === 'generating'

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
      </div>
    </div>
  )
}
