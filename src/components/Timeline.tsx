import { HISTORY } from '../models'

export default function Timeline({ big }: { big?: boolean }) {
  return (
    <section className="mt-8">
      <h2 className={`mb-3 font-black ${big ? 'text-3xl' : 'text-xl'}`}>📜 How we got here</h2>
      {/* Scrolls sideways on small screens; a line connects the years. */}
      <ol className="flex gap-3 overflow-x-auto pb-2">
        {HISTORY.map((h) => (
          <li
            key={h.year}
            className="min-w-40 flex-1 border-t-4 border-indigo-400 pt-2"
          >
            <div className={`font-black text-indigo-700 ${big ? 'text-2xl' : 'text-lg'}`}>
              {h.year}
            </div>
            <div className={big ? 'text-lg' : 'text-sm'}>{h.text}</div>
          </li>
        ))}
      </ol>
    </section>
  )
}
