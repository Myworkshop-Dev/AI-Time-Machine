import { useEffect, useState } from 'react'
import { DEFAULT_SETTINGS, MODELS } from './models'
import { useModels } from './hooks/useModel'
import ModelCard from './components/ModelCard'


export default function App() {
  const [sentPrompt, setSentPrompt] = useState('')
  const { states, busy, loadAll, generateAll } = useModels(MODELS)

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-indigo-600 px-4 py-4 text-white sm:px-6">
        <h1 className={`font-black ${presenting ? 'text-4xl' : 'text-2xl'}`}>🕰️ AI Time Machine</h1>
      </header>

      <main className={`mx-auto p-4 sm:p-6 ${presenting ? '' : 'max-w-7xl'}`}>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {MODELS.map((m) => (
            <ModelCard key={m.id} model={m} state={states[m.id]} prompt={sentPrompt} big={presenting} />
          ))}
        </div>
      </main>
    </div>
  )
}
