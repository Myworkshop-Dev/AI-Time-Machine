export interface Settings {
  maxNewTokens: number
  temperature: number
}

interface Props {
  settings: Settings
  onChange: (s: Settings) => void
}

export default function SettingsPanel({ settings, onChange }: Props) {
  return (
    <div className="mt-4 grid gap-4 rounded-xl border-2 border-indigo-200 bg-white p-4 sm:grid-cols-2">
      <label className="block">
        <div className="font-semibold">Answer length: {settings.maxNewTokens} tokens</div>
        <input
          type="range"
          min={10}
          max={100}
          step={5}
          value={settings.maxNewTokens}
          onChange={(e) => onChange({ ...settings, maxNewTokens: Number(e.target.value) })}
          className="w-full accent-indigo-600"
        />
        <div className="text-sm opacity-60">How many word-pieces each AI writes.</div>
      </label>
      <label className="block">
        <div className="font-semibold">Creativity (temperature): {settings.temperature.toFixed(1)}</div>
        <input
          type="range"
          min={0}
          max={1.5}
          step={0.1}
          value={settings.temperature}
          onChange={(e) => onChange({ ...settings, temperature: Number(e.target.value) })}
          className="w-full accent-indigo-600"
        />
        <div className="text-sm opacity-60">0 = always the safest word. Higher = more surprising.</div>
      </label>
    </div>
  )
}
