import { useState } from 'react'
import { ListChecks, CalendarDays, CalendarRange, PartyPopper, Gift, Clock3 } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge, Callout } from '../UI'
import { missions } from '../../data/game'

const tabs = [
  { key: 'Harian', icon: CalendarDays, color: '#a78bfa', desc: 'Reset tiap hari 02:00 KST' },
  { key: 'Mingguan', icon: CalendarRange, color: '#38bdf8', desc: 'Reset tiap Senin 02:00 KST' },
  { key: 'Event', icon: PartyPopper, color: '#f472b6', desc: 'Berubah tiap update' },
]

export default function Missions() {
  const [active, setActive] = useState('Harian')
  const current = tabs.find((t) => t.key === active)

  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Progression"
        title="Misi & Event"
        description="Sumber hadiah gratis paling konsisten: headphone, RP, diamond, dan kartu. Jangan lewatkan misi harian!"
        icon={ListChecks}
      />

      <div className="mb-6 flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`glass flex min-w-[150px] items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
              active === tab.key ? 'border-violet-400/50 bg-violet-500/15' : 'hover:border-white/25'
            }`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${tab.color}1f`, color: tab.color }}><tab.icon size={17} /></div>
            <div><div className="font-semibold text-white">{tab.key}</div><div className="text-[10px] text-slate-500">{tab.desc}</div></div>
          </button>
        ))}
      </div>

      <SectionTitle title={`Misi ${active}`} subtitle={current.desc} icon={Gift} />

      <Panel className="overflow-hidden">
        <div className="grid grid-cols-[1fr_1fr_auto] gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:px-5">
          <span>Misi</span><span className="hidden sm:block">Syarat</span><span>Hadiah</span>
        </div>
        <div className="divide-y divide-white/5">
          {missions[active].map((mission) => (
            <div key={mission.name} className="grid grid-cols-[1fr_1fr_auto] items-center gap-3 px-4 py-4 sm:px-5">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white">{mission.name}</div>
                <div className="mt-0.5 text-[11px] text-slate-500 sm:hidden">{mission.condition}</div>
              </div>
              <div className="hidden text-sm text-slate-400 sm:block">{mission.condition}</div>
              <div className="text-right"><Badge color="#fbbf24">{mission.reward}</Badge></div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Panel className="p-6">
          <div className="mb-3 flex items-center gap-2 text-violet-300"><Clock3 size={17} /><h3 className="font-display font-bold text-white">Kenapa misi penting?</h3></div>
          <p className="text-sm leading-relaxed text-slate-400">
            Misi harian memberi headphone gratis (yang berarti lebih banyak lagu tanpa mengeluarkan diamond) dan RP
            untuk power up. Menyelesaikan semua misi harian secara konsisten juga masuk hitungan misi mingguan.
          </p>
        </Panel>
        <Panel className="p-6">
          <div className="mb-3 flex items-center gap-2 text-fuchsia-300"><PartyPopper size={17} /><h3 className="font-display font-bold text-white">Jenis event</h3></div>
          <p className="text-sm leading-relaxed text-slate-400">
            Event mengikuti comeback artis, konser SMTOWN, musim liburan, atau perayaan game. Hadiahnya biasanya
            lebih besar: pack premium, diamond, kartu theme eksklusif, dan item dekorasi lobby.
          </p>
        </Panel>
      </div>

      <div className="mt-8"><Callout title="Daftar belum lengkap" tone="amber">Nama dan hadiah misi dapat berubah sesuai update. Tabel ini merangkum pola yang paling umum dari panduan komunitas.</Callout></div>
    </div>
  )
}
