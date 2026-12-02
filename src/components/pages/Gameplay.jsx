import { useMemo, useState } from 'react'
import {
  Gamepad2, MousePointer2, Timer, Layers3, Trophy, Calculator, Target,
  ArrowRight, Music2, Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader, SectionTitle, Panel, Badge, Callout } from '../UI'
import { judgements, difficulties } from '../../data/game'

const steps = [
  { icon: Music2, title: 'Pilih lagu', desc: 'Filter berdasarkan artis, theme, atau difficulty. Setiap lagu butuh 1 headphone.' },
  { icon: Layers3, title: 'Pasang kartu', desc: 'Deck kartu yang dipasang menentukan skor dasar tiap not. Lengkapi theme grup!' },
  { icon: MousePointer2, title: 'Tekan not', desc: 'Tap not berwarna tepat saat menyentuh garis penilaian di bawah layar.' },
  { icon: Trophy, title: 'Bandingkan skor', desc: 'Skor masuk ke My Record dan liga mingguan. Kejar peringkat lebih tinggi.' },
]

export default function Gameplay() {
  const [counts, setCounts] = useState({ SP: 120, P: 40, G: 10, M: 2 })
  const total = counts.SP + counts.P + counts.G + counts.M
  const raw = counts.SP * 1000 + counts.P * 500 + counts.G * 250
  const comboBonus = Math.max(0, (counts.SP + counts.P + counts.G) * 20)
  const score = useMemo(() => raw + comboBonus, [raw, comboBonus])
  const accuracy = total ? (((counts.SP + counts.P * 0.8 + counts.G * 0.5) / total) * 100).toFixed(1) : 0

  const setCount = (key, value) => setCounts((prev) => ({ ...prev, [key]: Math.max(0, Number(value) || 0) }))

  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Dasar game"
        title="Cara Bermain"
        description="Pahami alur permainan, penilaian not, dan cara skor dihitung—modal penting sebelum mengejar liga tinggi."
        icon={Gamepad2}
      />

      <section>
        <SectionTitle title="Alur satu kali main" icon={MousePointer2} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Panel key={step.title} className="glass-hover relative p-5">
              <div className="absolute right-4 top-4 font-display text-3xl font-extrabold text-white/5">0{i + 1}</div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300"><step.icon size={19} /></div>
              <h3 className="font-display font-bold text-white">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{step.desc}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Jenis penilaian not" subtitle="Makin tepat timing-mu, makin besar poin yang didapat." icon={Target} />
        <div className="grid gap-4 md:grid-cols-2">
          {judgements.map((j) => (
            <Panel key={j.key} className="glass-hover flex items-center gap-4 p-5">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 font-display text-lg font-extrabold"
                style={{ borderColor: `${j.color}88`, background: `${j.color}18`, color: j.color, boxShadow: `0 0 22px -8px ${j.color}` }}
              >
                {j.short}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-white">{j.key}</h3>
                  <Badge color={j.color}>{j.multiplier}x</Badge>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{j.desc}</p>
              </div>
            </Panel>
          ))}
        </div>
        <div className="mt-5"><Callout title="Combo" tone="cyan">Tap berturut-turut tanpa miss memberi bonus skor. Satu miss langsung memutus combo, jadi konsistensi lebih penting daripada sesekali SP.</Callout></div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Tingkat kesulitan" icon={Sparkles} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {difficulties.map((d) => (
            <Panel key={d.key} className="glass-hover relative overflow-hidden p-5">
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl" style={{ background: `${d.color}33` }} />
              <div className="relative">
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: d.stars }).map((_, i) => <span key={i} style={{ color: d.color }}>★</span>)}
                </div>
                <h3 className="font-display text-lg font-bold" style={{ color: d.color }}>{d.key}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{d.desc}</p>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      {/* SCORE LAB */}
      <section className="mt-12">
        <SectionTitle title="Score Lab" subtitle="Mainkan angkanya—lihat bagaimana tiap penilaian menyumbang skor." icon={Calculator} />
        <Panel className="overflow-hidden">
          <div className="grid lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-5 border-b border-white/10 p-6 lg:border-b-0 lg:border-r">
              {judgements.map((j) => (
                <div key={j.key}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-semibold" style={{ color: j.color }}>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: j.color }} /> {j.key}
                    </span>
                    <span className="font-display font-bold text-white">{counts[j.short]}</span>
                  </div>
                  <input
                    type="range" min="0" max="300" value={counts[j.short]}
                    onChange={(e) => setCount(j.short, e.target.value)}
                    className="w-full accent-violet-500"
                  />
                </div>
              ))}
              <p className="text-xs leading-relaxed text-slate-500">Geser slider untuk mensimulasikan jumlah not pada sebuah lagu.</p>
            </div>
            <div className="bg-gradient-to-br from-violet-500/10 to-transparent p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Skor simulasi</div>
              <div className="font-display mt-1 text-4xl font-extrabold text-white sm:text-5xl">{score.toLocaleString('id-ID')}</div>
              <div className="mt-1 text-sm text-slate-400">dari {total} not · akurasi {accuracy}%</div>
              <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-white/10">
                {judgements.map((j) => (
                  <div key={j.key} style={{ width: `${total ? (counts[j.short] / total) * 100 : 0}%`, background: j.color }} />
                ))}
              </div>
              <div className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between text-slate-400"><span>Skor dasar not</span><span className="font-semibold text-white">{raw.toLocaleString('id-ID')}</span></div>
                <div className="flex justify-between text-slate-400"><span>Bonus combo (simulasi)</span><span className="font-semibold text-emerald-300">+{comboBonus.toLocaleString('id-ID')}</span></div>
              </div>
              <div className="mt-5">
                <Callout title="Catatan" tone="amber">Ini simulasi sederhana untuk memahami bobot penilaian. Skor asli juga dipengaruhi level kartu, theme, dan skill lagu.</Callout>
              </div>
            </div>
          </div>
        </Panel>
      </section>

      <section className="mt-12">
        <SectionTitle title="Challenge Mode" icon={Trophy} />
        <Panel className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h3 className="font-display text-lg font-bold text-white">Lawan skor tertinggi kamu sendiri</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Challenge terbuka setelah kamu menyelesaikan seluruh lagu di satu difficulty. Target skornya
              berdasarkan <strong className="text-white">high score-mu + maksimal 10.000</strong>, dengan 3 kesempatan
              sekali masuk. Challenge muncul kembali secara acak, biasanya setelah 4–6 kali main lagu.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge color="#34d399">Kartu C</Badge><Badge color="#a78bfa">1 Headphone</Badge><Badge color="#fbbf24">2.500–5.000+ RP</Badge>
            </div>
          </div>
          <Link to="/leagues" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-white transition hover:border-violet-400/50">
            Lihat liga <ArrowRight size={15} />
          </Link>
        </Panel>
      </section>
    </div>
  )
}
