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
      </label>
    </div>
  )
}
