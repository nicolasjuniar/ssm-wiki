import { Layers, Sparkles, ArrowRight, Users, Gem, RefreshCw, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader, SectionTitle, Panel, Badge, Callout } from '../UI'
import { grades, cardSteps } from '../../data/game'

function GradeCard({ grade, index }) {
  return (
    <div className="group relative flex-1">
      <div
        className="glass glass-hover relative h-full overflow-hidden rounded-2xl p-5 text-center"
        style={{ boxShadow: `inset 0 -2px 0 ${grade.color}77` }}
      >
        <div className="absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full blur-3xl transition group-hover:opacity-100 opacity-50" style={{ background: `${grade.color}55` }} />
        <div className="relative">
          <div
            className="font-display mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border-2 text-3xl font-extrabold"
            style={{ color: grade.color, borderColor: `${grade.color}77`, background: `${grade.color}14` }}
          >
            {grade.key}
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Grade {index + 1}</div>
          <div className="font-display mt-1 font-bold text-white">{grade.label}</div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">{grade.desc}</p>
        </div>
      </div>
      {index < grades.length - 1 && (
        <ArrowRight size={18} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-slate-600 sm:block" />
      )}
    </div>
  )
}

export default function Cards() {
  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Dasar game"
        title="Kartu & Theme"
        description="Kartu adalah jantung progression SSM. Pahami grade, cara upgrade, dan mengapa theme yang lengkap bikin skor melonjak."
        icon={Layers}
      />

      <section>
        <SectionTitle title="Lima grade kartu" subtitle="Semakin tinggi grade, semakin besar kontribusi skor." icon={Star} />
        <div className="flex flex-col gap-3 sm:flex-row">
          {grades.map((grade, i) => <GradeCard key={grade.key} grade={grade} index={i} />)}
        </div>
        <div className="mt-5"><Callout title="Urutan" tone="violet">C → B → A → S → R. Setelah mencapai R, kartu masih bisa dinaikkan terus ke R2, R3, dan seterusnya.</Callout></div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Cara naikkan kartu" subtitle="Lima langkah dari kartu biasa sampai deck siap kompetisi." icon={Sparkles} />
        <Panel className="p-6 sm:p-8">
          <div className="relative space-y-6">
            <div className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-violet-400/60 via-fuchsia-400/30 to-transparent" />
            {cardSteps.map((step, i) => (
              <div key={step.title} className="relative flex gap-5">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-[#141025] font-display text-xs font-bold text-violet-300">
                  {i + 1}
                </div>
                <div className="pb-1">
                  <h3 className="font-display font-bold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><Gem size={19} /></div>
            <h3 className="font-display text-lg font-bold text-white">Power Up vs Upgrade</h3>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-1 font-semibold text-cyan-300">Power Up ⭐</div>
              <p className="text-sm leading-relaxed text-slate-400">Menaikkan <strong className="text-white">level</strong> kartu (maks 5 bintang untuk grade C/B/A/S) dengan kartu material. RP dipakai tiap kali power up.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-1 font-semibold text-fuchsia-300">Upgrade ♻️</div>
              <p className="text-sm leading-relaxed text-slate-400">Menaikkan <strong className="text-white">grade</strong> kartu. Butuh kartu dengan artis, theme, grade, dan level yang sama persis sebagai material.</p>
            </div>
          </div>
        </Panel>

        <Panel className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-300"><Users size={19} /></div>
            <h3 className="font-display text-lg font-bold text-white">Slot deck per grup</h3>
          </div>
          <div className="space-y-3 text-sm">
            {[
              { type: 'Solo', slots: '3 slot', desc: 'Vocal, Dance, Rhythm' },
              { type: 'Duo', slots: '4 slot', desc: 'Vocal & Dance untuk tiap anggota' },
              { type: 'Full group', slots: 'Sesuai jumlah anggota', desc: 'Satu slot per anggota' },
            ].map((row) => (
              <div key={row.type} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div><div className="font-semibold text-white">{row.type}</div><div className="text-xs text-slate-500">{row.desc}</div></div>
                <Badge color="#fbbf24">{row.slots}</Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs leading-relaxed text-slate-500">Total slot kartu untuk seluruh artis mencapai ratusan—makanya inventory slot sering jadi investasi penting.</div>
        </Panel>
      </section>

      <section className="mt-12">
        <SectionTitle title="Kenapa theme penting?" icon={RefreshCw} />
        <Panel className="grid gap-6 p-6 md:grid-cols-2 md:items-center">
          <p className="text-sm leading-relaxed text-slate-300">
            Setiap kartu punya <strong className="text-white">theme</strong> (konsep album/era). Saat kamu memasang kartu
            dari theme yang sama dan slot anggota terisi semua, kamu mendapat <strong className="text-violet-300">bonus skor tambahan</strong>.
            Inilah sebabnya satu kartu R dari theme tertinggal bisa lebih berharga daripada banyak kartu A yang tersebar.
          </p>
          <div className="rounded-xl border border-violet-400/20 bg-violet-500/[0.07] p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-violet-200"><Star size={16} /> Prioritas pemain</div>
            <ol className="space-y-2 text-sm text-slate-300">
              <li>1. Pilih satu grup & satu theme sebagai fokus.</li>
              <li>2. Lengkapi slot anggota dengan theme itu.</li>
              <li>3. Power up ke level 5, lalu upgrade ke S dan R.</li>
              <li>4. Baru pindah ke grup/theme berikutnya.</li>
            </ol>
          </div>
        </Panel>
      </section>

      <Panel className="mt-12 flex flex-wrap items-center justify-between gap-4 border-fuchsia-400/20 bg-fuchsia-500/[0.07] p-6">
        <div>
          <div className="font-display text-lg font-bold text-white">Sudah paham kartunya?</div>
          <p className="mt-1 text-sm text-slate-400">Sekarang lihat daftar artis dan pilih deck favoritmu.</p>
        </div>
        <Link to="/artists" className="inline-flex items-center gap-2 rounded-xl bg-fuchsia-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-fuchsia-500">
          Lihat artis <ArrowRight size={15} />
        </Link>
      </Panel>
    </div>
  )
}
