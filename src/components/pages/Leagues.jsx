import { Trophy, Crown, CalendarDays, Star, Target, ArrowUp, ArrowDown, Sparkles } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge, Callout } from '../UI'
import { leagues, leagueModes } from '../../data/game'

const modeIcons = { calendar: CalendarDays, star: Star, crown: Crown, target: Target }

export default function Leagues() {
  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Progression"
        title="Liga & Rank"
        description="Lima tier, tiga level di tiap tier, dan beberapa mode kompetisi. Ini cara pemain SSM mengukur seberapa jauh mereka melangkah."
        icon={Trophy}
      />

      <section>
        <SectionTitle title="Tangga liga mingguan" subtitle="Dari Bronze sampai Master, masing-masing punya I–III." icon={Trophy} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {leagues.map((league, i) => (
            <Panel key={league.tier} className="glass-hover relative overflow-hidden p-5" style={{ borderColor: `${league.color}33` }}>
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-40 blur-2xl" style={{ background: league.color }} />
              <div className="relative">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold" style={{ color: league.color }}>{league.tier}</span>
                  <Badge color={league.color}>{league.roman}</Badge>
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Level {i + 1} · {league.range}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{league.desc}</p>
              </div>
            </Panel>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Panel className="flex items-start gap-3 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-300"><ArrowUp size={17} /></div>
            <div><div className="font-semibold text-white">Naik tier</div><p className="mt-1 text-sm text-slate-400">Finis di posisi 1–5 saat liga ditutup.</p></div>
          </Panel>
          <Panel className="flex items-start gap-3 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-300"><ArrowDown size={17} /></div>
            <div><div className="font-semibold text-white">Turun tier</div><p className="mt-1 text-sm text-slate-400">Finis di posisi 16–20 (peringkat terbawah).</p></div>
          </Panel>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Mode kompetisi" subtitle="Empat cara berbeda untuk menguji skor kamu." icon={Crown} />
        <div className="grid gap-4 md:grid-cols-2">
          {leagueModes.map((mode) => {
            const Icon = modeIcons[mode.icon] || Star
            return (
              <Panel key={mode.name} className="glass-hover relative overflow-hidden p-6">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-30 blur-3xl" style={{ background: mode.color }} />
                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${mode.color}1f`, color: mode.color }}><Icon size={19} /></div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{mode.name}</h3>
                      <div className="text-[11px] text-slate-500">{mode.reset}</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400">{mode.desc}</p>
                  <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300">
                    <span className="font-bold text-white">Hadiah: </span>{mode.rewards}
                  </div>
                </div>
              </Panel>
            )
          })}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel className="p-6">
          <h3 className="font-display text-lg font-bold text-white">Cara kerja Weekly League</h3>
          <ol className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
            {[
              '20 pemain dikumpulkan dalam satu liga untuk satu minggu kompetisi.',
              'Yang dihitung adalah skor tertinggi dari tiap grup—maksimal lima grup.',
              'Karena itu, kuatkan minimal lima grup berbeda, bukan hanya satu grup favorit.',
              'Liga ditutup setiap Senin 02:00 KST; posisi akhir menentukan naik/turun tier dan hadiah.',
            ].map((text, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-display text-xs font-bold text-violet-300">{i + 1}</span>
                {text}
              </li>
            ))}
          </ol>
        </Panel>
        <Panel className="bg-gradient-to-br from-amber-500/10 to-transparent p-6">
          <div className="mb-3 flex items-center gap-2 text-amber-300"><Sparkles size={17} /><h3 className="font-display text-lg font-bold">Strategi ringkas</h3></div>
          <p className="text-sm leading-relaxed text-slate-300">
            Kalau kamu kesulitan mengumpulkan diamond, strategi yang sering dipakai pemain adalah sengaja
            turun ke liga lebih rendah, lalu meraih posisi 1–3 di sana untuk mendapat hadiah lebih mudah.
            Tetap pastikan deck lima grup kamu cukup kuat.
          </p>
          <div className="mt-4"><Badge color="#fbbf24">Master = gerbang Arena</Badge></div>
        </Panel>
      </section>

      <div className="mt-8"><Callout title="Reset" tone="cyan">Weekly League dan Master Arena direset setiap Senin pukul 02:00 waktu Korea (KST). Misi harian direset tiap hari pada jam yang sama.</Callout></div>
    </div>
  )
}
