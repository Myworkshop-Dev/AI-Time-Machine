import { useEffect, useState } from 'react'


export default function App() {

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-indigo-600 px-4 py-4 text-white sm:px-6">
        <h1 className={`font-black ${presenting ? 'text-4xl' : 'text-2xl'}`}>🕰️ AI Time Machine</h1>
      </header>

      <main className={`mx-auto p-4 sm:p-6 ${presenting ? '' : 'max-w-7xl'}`}>
      </main>
    </div>
  )
}
