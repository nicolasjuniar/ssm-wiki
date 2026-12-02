import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, BookOpen, Gamepad2, Layers, Users, Music2, Trophy, Flame,
  Sparkles, Disc3, Headphones, CalendarDays, Zap,
} from 'lucide-react'
import { Panel, SectionTitle, Badge, LevelBar } from '../UI'
import { artists } from '../../data/artists'
import { hardestSongs } from '../../data/songs'

const quickLinks = [
  { to: '/gameplay', icon: Gamepad2, title: 'Cara Bermain', desc: 'Not, timing, dan sistem skor.', color: '#a78bfa' },
  { to: '/cards', icon: Layers, title: 'Kartu & Theme', desc: 'Grade, upgrade, dan power up.', color: '#f472b6' },
  { to: '/artists', icon: Users, title: 'Daftar Artis', desc: '70+ artis SM di dalam game.', color: '#38bdf8' },
  { to: '/songs', icon: Music2, title: 'Daftar Lagu', desc: 'Hit populer sampai yang tersulit.', color: '#4ade80' },
  { to: '/leagues', icon: Trophy, title: 'Liga & Rank', desc: 'Bronze hingga Master Arena.', color: '#fbbf24' },
  { to: '/tips', icon: Zap, title: 'Tips Pemula', desc: 'Roadmap dan pertanyaan umum.', color: '#fb7185' },
]

const heroStats = [
  { value: '2014', label: 'Tahun rilis' },
  { value: '1400+', label: 'Lagu' },
  { value: '100+', label: 'Artis' },
  { value: '4500+', label: 'Jenis kartu' },
]

const featured = ['EXO', 'Girls’ Generation', 'SHINee', 'aespa', 'NCT DREAM', 'Red Velvet']
  .map((name) => artists.find((a) => a.name === name)).filter(Boolean)

function NoteLane() {
  const notes = [
    { left: '8%', color: '#c084fc', delay: '0s' },
    { left: '35%', color: '#38bdf8', delay: '0.45s' },
    { left: '62%', color: '#f472b6', delay: '0.9s' },
    { left: '87%', color: '#4ade80', delay: '1.3s' },
  ]
  return (
    <div className="relative h-[210px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#17102b] to-[#0a0814]">
      <div className="grid-pattern absolute inset-0" />
      <div className="absolute inset-x-0 bottom-10 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent shadow-[0_0_18px_2px_rgba(167,139,250,0.5)]" />
      <div className="absolute bottom-10 left-0 right-0 flex justify-around px-2 opacity-25">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-8 w-14 rounded-lg border border-violet-300/60" />)}
      </div>
      {notes.map((note, i) => (
        <div key={i} className="note-fall absolute top-0" style={{ left: note.left, animationDelay: note.delay }}>
          <div className="h-6 w-14 rounded-lg border border-white/40 shadow-lg" style={{ background: `${note.color}cc`, boxShadow: `0 0 18px ${note.color}88` }} />
        </div>
      ))}
      <div className="absolute bottom-3 left-4 flex items-center gap-2 text-[11px] font-semibold text-slate-400">
        <span className="h-2 w-2 rounded-full bg-emerald-400" /> SUPER PERFECT COMBO ×128
      </div>
    </div>
  )
}

function HeroCard() {
  return (
    <div className="relative animate-float-slow rounded-2xl border border-white/15 bg-gradient-to-br from-fuchsia-500/25 via-violet-500/15 to-cyan-400/10 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-violet-200/80">
        <span>Featured Theme</span><span>R CARD</span>
      </div>
      <div className="mb-3 flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/40 to-fuchsia-500/25 text-5xl">🎤</div>
      <div className="font-display text-lg font-bold text-white">Next Level</div>
      <div className="text-xs text-violet-200/70">aespa · Savage</div>
      <div className="mt-3 flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className="text-sm text-amber-300">★</span>)}
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="fade-in space-y-16">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#171033] via-[#0e0a1c] to-[#0a0a16] px-6 py-10 sm:px-10 sm:py-14">
        <div className="animate-pulse-glow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-600/25 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-52 w-52 rounded-full bg-fuchsia-500/10 blur-[90px]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-bold text-violet-200">
              <Sparkles size={14} /> Panduan komunitas SuperStar SMTOWN
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-6xl">
              Semua tentang <span className="gradient-text">SSM</span>,<br />dalam satu wiki.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300/90 sm:text-base">
              Dari cara membaca not, mengoleksi kartu R, menaklukkan lagu tersulit, sampai naik ke liga Master.
              Semua yang kamu butuhkan untuk jadi rhythm master SMTOWN ada di sini.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => navigate('/gameplay')} className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-12px_rgba(168,85,247,0.9)] transition hover:brightness-110">
                Mulai belajar <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </button>
              <Link to="/artists" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:border-violet-400/50 hover:bg-violet-500/10">
                Lihat artis
              </Link>
            </div>
            <div className="mt-9 grid max-w-lg grid-cols-4 gap-3 border-t border-white/10 pt-6">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-xl font-extrabold text-white sm:text-2xl">{stat.value}</div>
                  <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -left-8 top-10 z-10 hidden w-40 sm:block"><HeroCard /></div>
            <div className="relative ml-auto w-full sm:ml-16">
              <NoteLane />
              <div className="absolute -bottom-5 -right-2 z-10 w-44 rounded-xl border border-white/10 bg-[#120e20]/95 p-3 shadow-xl backdrop-blur">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-white"><Trophy size={13} className="text-amber-300" /> Weekly League</div>
                <div className="space-y-1.5">
                  {['Gold II', 'Gold I', 'Platinum III'].map((tier, i) => (
                    <div key={tier} className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1 text-[10px] text-slate-300">
                      <span>{i + 1}. {tier}</span><span className="text-amber-300">{['82,410', '91,205', '104,880'][i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section>
        <SectionTitle title="Mau mulai dari mana?" subtitle="Pilih topik yang paling kamu butuhkan." icon={BookOpen} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) => (
            <Link key={item.to} to={item.to} className="glass glass-hover group relative overflow-hidden rounded-2xl p-5">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition group-hover:scale-150" style={{ background: `${item.color}22` }} />
              <div className="relative">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${item.color}1f`, color: item.color }}>
                  <item.icon size={21} strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold" style={{ color: item.color }}>
                  Buka halaman <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED ARTISTS */}
      <section>
        <SectionTitle
          title="Artis yang paling sering diburu"
          subtitle="Koleksi kartu dari grup-grup ini jadi incaran banyak pemain."
          icon={Users}
          right={<Link to="/artists" className="flex items-center gap-1 text-sm font-bold text-violet-300 hover:text-violet-200">Lihat semua <ArrowRight size={15} /></Link>}
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featured.map((artist) => (
            <Link key={artist.name} to="/artists" className="glass glass-hover group relative overflow-hidden rounded-2xl p-4">
              <div className="h-1 w-10 rounded-full transition-all group-hover:w-16" style={{ background: artist.color }} />
              <div className="mt-4 font-display text-sm font-bold leading-tight text-white">{artist.name}</div>
              <div className="mt-1 text-[11px] text-slate-500">{artist.type} · {artist.debut}</div>
              <div className="mt-3 truncate text-[11px] text-slate-400">{artist.hits[0]}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* HARDEST SONGS */}
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionTitle title="5 lagu paling menantang" subtitle="Siap menguji timing kamu?" icon={Flame} />
          <Panel className="divide-y divide-white/5 p-2">
            {hardestSongs.slice(0, 5).map((song, i) => (
              <div key={song.title} className="flex items-center gap-3 px-3 py-3 transition hover:bg-white/[0.03]">
                <span className="font-display w-6 text-center text-lg font-extrabold text-slate-600">0{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white">{song.title}</div>
                  <div className="text-xs text-slate-500">{song.artist}</div>
                </div>
                <LevelBar level={song.level} color="#fb7185" />
              </div>
            ))}
          </Panel>
          <Link to="/songs" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-violet-300 hover:text-violet-200">Lihat daftar lagu lengkap <ArrowRight size={15} /></Link>
        </div>
        <div>
          <SectionTitle title="Sekilas game" subtitle="Fakta singkat sebelum menyelam." icon={Disc3} />
          <Panel className="space-y-4 p-5">
            {[
              { icon: Headphones, text: 'Satu headphone dipakai untuk satu kali main lagu.' },
              { icon: CalendarDays, text: 'Liga dan misi direset setiap Senin pukul 02:00 KST.' },
              { icon: Trophy, text: 'Lima skor terbaik dari lima grup berbeda menentukan rank mingguan.' },
              { icon: Layers, text: 'Kartu naik dari C → B → A → S → R dengan material yang cocok.' },
            ].map((item) => (
              <div key={item.text} className="flex gap-3 text-sm text-slate-300">
                <item.icon size={17} className="mt-0.5 shrink-0 text-violet-300" />
                {item.text}
              </div>
            ))}
            <div className="pt-2">
              <Badge color="#f472b6">Dibaca 5 menit</Badge>
            </div>
          </Panel>
        </div>
      </section>
    </div>
  )
}
