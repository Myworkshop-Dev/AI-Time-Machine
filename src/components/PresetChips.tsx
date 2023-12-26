import { PRESETS } from '../models'

export default function PresetChips({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {PRESETS.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPick(p)}
          className="rounded-full border-2 border-indigo-200 bg-white px-4 py-1.5 text-base hover:border-indigo-500 hover:bg-indigo-50"
        >
          {p}
        </button>
      ))}
    </div>
  )
}
