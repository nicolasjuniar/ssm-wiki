import { useMemo, useState } from 'react'
import { BookOpen, Search } from 'lucide-react'
import { PageHeader, Panel, SearchInput } from '../UI'
import { glossary } from '../../data/game'

export default function Glossary() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossary.filter((item) => !q || `${item.term} ${item.def}`.toLowerCase().includes(q))
  }, [query])

  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Lainnya"
        title="Glosarium"
        description="Kamus singkat istilah yang sering muncul di komunitas SSM dan di dalam game."
        icon={BookOpen}
      />

      <div className="relative mb-6 max-w-xl">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <SearchInput value={query} onChange={setQuery} placeholder="Cari istilah..." className="pl-10" />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((item) => (
          <Panel key={item.term} className="glass-hover p-5">
            <div className="flex items-start gap-4">
              <div className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-xs font-extrabold text-violet-300">
                {item.term.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="font-display font-bold text-white">{item.term}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.def}</p>
              </div>
            </div>
          </Panel>
        ))}
      </div>

      {filtered.length === 0 && <Panel className="py-16 text-center text-slate-500">Tidak ada istilah yang cocok.</Panel>}
    </div>
  )
}
