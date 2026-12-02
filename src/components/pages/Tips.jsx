import { useState } from 'react'
import { Lightbulb, ChevronDown, Map, Sparkles, MessageCircleQuestion } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge } from '../UI'
import { tips, roadmap } from '../../data/game'

export default function Tips() {
  const [open, setOpen] = useState(0)

  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Lainnya"
        title="Tips & Pertanyaan Umum"
        description="Roadmap pemula sampai Master, plus jawaban atas pertanyaan yang paling sering ditanyakan komunitas."
        icon={Lightbulb}
      />

      <section>
        <SectionTitle title="Roadmap progression" subtitle="Lima tahap yang bisa dipakai sebagai panduan." icon={Map} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {roadmap.map((item, i) => (
            <Panel key={item.step} className="glass-hover relative overflow-hidden p-5">
              <div className="font-display mb-3 text-3xl font-extrabold text-white/10">{item.step}</div>
              <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
              <h3 className="font-display text-sm font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
              {i < roadmap.length - 1 && <div className="absolute -right-2 top-1/2 hidden h-px w-4 bg-violet-400/40 lg:block" />}
            </Panel>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Pertanyaan yang sering ditanyakan" icon={MessageCircleQuestion} />
        <div className="space-y-3">
          {tips.map((tip, i) => {
            const isOpen = open === i
            return (
              <Panel key={tip.q} className={`overflow-hidden transition ${isOpen ? 'border-violet-400/40 bg-violet-500/[0.07]' : ''}`}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-white sm:text-[15px]">
                    <span className="font-display shrink-0 text-violet-400">{String(i + 1).padStart(2, '0')}</span>
                    {tip.q}
                  </span>
                  <ChevronDown size={18} className={`shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180 text-violet-300' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="border-t border-white/5 px-5 py-4 pl-12 text-sm leading-relaxed text-slate-300">{tip.a}</p>
                  </div>
                </div>
              </Panel>
            )
          })}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Kebiasaan kecil yang membantu" icon={Sparkles} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Main tiap hari', desc: 'Lima lagu sehari lebih efektif daripada maraton sekali seminggu untuk peringkat liga.' },
            { title: 'Catat high score', desc: 'My Record di layar pilih lagu menyimpan skor terbaik bulanan—pakai sebagai patokan progres.' },
            { title: 'Fokus satu theme', desc: 'Deck yang lengkap memberi bonus lebih besar daripada kartu kuat yang bersebaran.' },
            { title: 'Latih pola, bukan panik', desc: 'Baca not jauh sebelum garis. Kalau miss, lewati dan lanjut—jangan mengejar not yang sudah lewat.' },
            { title: 'Tunggu event', desc: 'Banyak event memberi boost upgrade atau hadiah ekstra. Sabar sering lebih murah.' },
            { title: 'Istirahat', desc: 'Timing buruk saat lelah lebih sering terjadi daripada kurangnya kartu.' },
          ].map((item) => (
            <Panel key={item.title} className="glass-hover p-5">
              <div className="mb-2 h-1 w-8 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" />
              <h3 className="font-display font-bold text-white">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </Panel>
          ))}
        </div>
      </section>

      <Panel className="mt-10 flex flex-wrap items-center justify-between gap-4 border-amber-400/20 bg-amber-500/[0.06] p-6">
        <div><div className="font-display text-lg font-bold text-white">Istilah yang belum dipahami?</div><p className="mt-1 text-sm text-slate-400">Cek glosarium untuk arti SP, combo, deck, dan lainnya.</p></div>
        <Badge color="#fbbf24">Glosarium →</Badge>
      </Panel>
    </div>
  )
}
