import { useMemo, useState } from 'react'
import { Users, Search, X, Music2, CalendarDays, Layers, Sparkles } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge, SearchInput, FilterChips, Callout } from '../UI'
import { artists, artistTypes, artistCount } from '../../data/artists'

export default function Artists() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('Semua')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return artists.filter((a) => {
      const matchType = type === 'Semua' || a.type === type
      const matchQuery = !q || `${a.name} ${a.hits.join(' ')} ${a.info}`.toLowerCase().includes(q)
      return matchType && matchQuery
    })
  }, [query, type])

  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Dasar game"
        title="Daftar Artis & Grup"
        description={`${artistCount} artis, grup, unit, dan proyek khusus SM Entertainment yang lagu dan kartunya muncul di SuperStar SMTOWN.`}
        icon={Users}
      />

      <Panel className="mb-6 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <SearchInput value={query} onChange={setQuery} placeholder="Cari artis atau lagu andalan..." className="pl-10" />
          </div>
          <div className="text-xs font-semibold text-slate-500">{filtered.length} dari {artistCount} artis</div>
        </div>
        <div className="mt-4"><FilterChips options={artistTypes} value={type} onChange={setType} /></div>
      </Panel>

      {filtered.length === 0 ? (
        <Panel className="py-16 text-center text-slate-400">Tidak ada artis yang cocok dengan pencarianmu.</Panel>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((artist) => (
            <button
              key={artist.name}
              onClick={() => setSelected(artist)}
              className="glass glass-hover group relative overflow-hidden rounded-2xl p-5 text-left"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-40 blur-3xl transition group-hover:scale-125 group-hover:opacity-70" style={{ background: artist.color }} />
              <div className="relative">
                <div className="mb-3 h-1 w-10 rounded-full transition-all group-hover:w-20" style={{ background: artist.color }} />
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-bold leading-tight text-white">{artist.name}</h3>
                  <Badge color={artist.color}>{artist.type.replace(' & Sub-unit', '')}</Badge>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">{artist.info}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {artist.hits.slice(0, 2).map((hit) => (
                    <span key={hit} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">{hit}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-3 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1"><CalendarDays size={12} /> {artist.debut}</span>
                  {artist.members > 0 && <span className="flex items-center gap-1"><Users size={12} /> {artist.members} slot</span>}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="mt-8">
        <Callout title="Slot kartu" tone="cyan">
          Angka “slot” pada kartu artis menunjukkan jumlah kartu anggota yang bisa dikoleksi untuk grup tersebut
          (solo = 3, duo = 4, grup penuh = sesuai jumlah anggota). Detail bisa berubah setelah update.
        </Callout>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={() => setSelected(null)}>
          <Panel className="relative w-full max-w-lg overflow-hidden p-6 sm:p-7" onMouseDown={(e) => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"><X size={18} /></button>
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl" style={{ background: selected.color }} />
            <div className="relative">
              <Badge color={selected.color}>{selected.type}</Badge>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-white">{selected.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{selected.info}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500"><CalendarDays size={13} /> Debut</div>
                  <div className="font-display mt-1 text-lg font-bold text-white">{selected.debut}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500"><Layers size={13} /> Slot kartu</div>
                  <div className="font-display mt-1 text-lg font-bold text-white">{selected.members || '—'}</div>
                </div>
              </div>
              <div className="mt-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white"><Music2 size={15} className="text-violet-300" /> Lagu yang bisa dicari</div>
                <div className="flex flex-wrap gap-2">
                  {selected.hits.map((hit) => <span key={hit} className="rounded-lg border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-200">{hit}</span>)}
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><Sparkles size={13} /> Klik di luar panel untuk menutup</div>
            </div>
          </Panel>
        </div>
      )}
    </div>
  )
}
