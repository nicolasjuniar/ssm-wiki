import { useMemo, useState } from 'react'
import { Music2, Search, Flame, ArrowUpDown, Info } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge, SearchInput, FilterChips, LevelBar, Callout } from '../UI'
import { songs, songTags } from '../../data/songs'

export default function Songs() {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('Semua')
  const [sort, setSort] = useState('level')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = songs.filter((song) => {
      const matchTag = tag === 'Semua' || song.tag === tag
      const matchQuery = !q || `${song.title} ${song.artist} ${song.album}`.toLowerCase().includes(q)
      return matchTag && matchQuery
    })
    return [...result].sort((a, b) => sort === 'level' ? b.level - a.level : a.title.localeCompare(b.title))
  }, [query, tag, sort])

  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Dasar game"
        title="Daftar Lagu"
        description="Kumpulan lagu hits, klasik, dan chart paling menantang dari katalog SuperStar SMTOWN—lengkap dengan filter dan level Hard."
        icon={Music2}
      />

      <div className="mb-6">
        <Callout title="Level perkiraan" tone="amber">
          Angka level Hard (skala 1–15) adalah perkiraan dari data komunitas dan bisa berubah setelah update.
          Daftar ini adalah kurasi, bukan daftar lengkap seluruh lagu di game.
        </Callout>
      </div>

      <Panel className="mb-6 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <SearchInput value={query} onChange={setQuery} placeholder="Cari judul lagu, artis, atau album..." className="pl-10" />
          </div>
          <button
            onClick={() => setSort(sort === 'level' ? 'title' : 'level')}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-violet-400/40 hover:text-white"
          >
            <ArrowUpDown size={14} /> {sort === 'level' ? 'Level ↑' : 'Judul A–Z'}
          </button>
          <div className="text-xs font-semibold text-slate-500">{filtered.length} lagu</div>
        </div>
        <div className="mt-4"><FilterChips options={songTags} value={tag} onChange={setTag} /></div>
      </Panel>

      <SectionTitle title="Hasil pencarian" subtitle="Klik filter “Tersulit” untuk melihat lagu level tertinggi." icon={Flame} />

      <Panel className="overflow-hidden">
        <div className="grid grid-cols-[28px_1fr_90px_70px] gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:grid-cols-[36px_1.5fr_1fr_100px_80px]">
          <span>#</span><span>Judul</span><span className="hidden sm:block">Artis</span><span>Level Hard</span><span className="hidden sm:block">Tag</span>
        </div>
        <div className="divide-y divide-white/5">
          {filtered.map((song, i) => (
            <div key={`${song.title}-${i}`} className="grid grid-cols-[28px_1fr_90px_70px] items-center gap-3 px-4 py-3 transition hover:bg-white/[0.035] sm:grid-cols-[36px_1.5fr_1fr_100px_80px]">
              <span className="font-display text-sm font-bold text-slate-600">{String(i + 1).padStart(2, '0')}</span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">{song.title}</div>
                <div className="truncate text-[11px] text-slate-500 sm:hidden">{song.artist} · {song.album}</div>
                {song.note && <div className="mt-0.5 hidden truncate text-[11px] text-slate-500 sm:block">{song.note}</div>}
              </div>
              <div className="hidden truncate text-xs text-slate-400 sm:block">{song.artist}<div className="text-[11px] text-slate-600">{song.album} · {song.year}</div></div>
              <LevelBar level={song.level} color={song.level === 15 ? '#fb7185' : song.level >= 12 ? '#fbbf24' : '#a78bfa'} />
              <div className="hidden sm:block"><Badge color={song.tag === 'Tersulit' ? '#fb7185' : song.tag === 'Era Baru' ? '#38bdf8' : '#a78bfa'}>{song.tag}</Badge></div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <div className="py-16 text-center text-sm text-slate-500">Tidak ada lagu yang cocok.</div>}
      </Panel>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Panel className="p-5">
          <h3 className="font-display font-bold text-white">Kenapa lagu tertentu sulit?</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Difficulty dipengaruhi kepadatan not, kecepatan tempo, perubahan arah, dan durasi. Lagu dengan
            remix atau aransemen khusus sering memiliki chart lebih berat dari versi aslinya.
          </p>
        </Panel>
        <Panel className="p-5">
          <h3 className="font-display font-bold text-white">Tips latihan</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Mainkan lagu sulit di difficulty Easy/Normal lebih dulu untuk hafal polanya. Setelah nyaman,
            naik ke Hard dan fokus menjaga combo daripada mengejar satu SP di awal lagu.
          </p>
        </Panel>
      </div>

      <div className="mt-6 flex items-start gap-2 text-xs text-slate-600"><Info size={14} className="mt-0.5 shrink-0" /> Data lagu disusun dari katalog publik dan pengamatan komunitas; tidak semua lagu tercantum.</div>
    </div>
  )
}
