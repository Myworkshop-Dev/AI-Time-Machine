import { useEffect, useState } from 'react'
import { DEFAULT_SETTINGS, MODELS } from './models'
import { useModels } from './hooks/useModel'
import ModelCard from './components/ModelCard'
import PresetChips from './components/PresetChips'
import SettingsPanel from './components/SettingsPanel'
import Timeline from './components/Timeline'

const headerBtn =
  'rounded-lg bg-white/20 px-3 py-2 text-sm font-semibold hover:bg-white/30 disabled:opacity-50'

export default function App() {
  const [input, setInput] = useState('')
  const [sentPrompt, setSentPrompt] = useState('')
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [showSettings, setShowSettings] = useState(false)
  const { states, busy, loadAll, generateAll } = useModels(MODELS)
  const [presenting, setPresenting] = useState(false)

  // Leaving full screen (e.g. with Esc) also leaves presentation mode.
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setPresenting(false)
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const togglePresenting = () => {
    if (presenting) {
      setPresenting(false)
      if (document.fullscreenElement) document.exitFullscreen()
    } else {
      setPresenting(true)
      // Full screen can be refused (e.g. on some phones); big text still works.
      document.documentElement.requestFullscreen?.().catch(() => {})
    }
  }

  const go = (text = input) => {
    const prompt = text.trim()
    if (!prompt || busy) return
    setSentPrompt(prompt)
    generateAll(prompt, settings.maxNewTokens, settings.temperature)
  }

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-indigo-600 px-4 py-4 text-white sm:px-6">
        <h1 className={`font-black ${presenting ? 'text-4xl' : 'text-2xl'}`}>🕰️ AI Time Machine</h1>
        <div className="flex flex-wrap gap-2">
          {!presenting && (
            <>
              <button onClick={loadAll} disabled={busy} className={headerBtn}>
                Load all models
              </button>
              <button onClick={() => setShowSettings((v) => !v)} className={headerBtn}>
                ⚙ Settings
              </button>
            </>
          )}
          <button onClick={togglePresenting} className={headerBtn}>
            {presenting ? '✕ Exit presentation' : '📽 Presentation'}
          </button>
        </div>
      </header>

      <main className={`mx-auto p-4 sm:p-6 ${presenting ? '' : 'max-w-7xl'}`}>
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            go()
          }}
        >
          <input
            className="flex-1 rounded-xl border-2 border-indigo-300 bg-white px-4 py-3 text-xl outline-none focus:border-indigo-600"
            placeholder="Type the start of a sentence..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="rounded-xl bg-indigo-600 px-6 py-3 text-xl font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            Go back in time ▶
          </button>
        </form>

        <PresetChips
          onPick={(p) => {
            setInput(p)
            go(p)
          }}
        />

        {showSettings && !presenting && <SettingsPanel settings={settings} onChange={setSettings} />}

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {MODELS.map((m) => (
            <ModelCard key={m.id} model={m} state={states[m.id]} prompt={sentPrompt} big={presenting} />
          ))}
        </div>

        <Timeline big={presenting} />
      </main>
    </div>
  )
}
