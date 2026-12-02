import { Coins, Headphones, Gem, Ticket, Crown, Sparkles, TrendingUp } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge, Callout } from '../UI'
import { currencies } from '../../data/game'

const icons = { headphones: Headphones, gem: Gem, coins: Coins, ticket: Ticket, crown: Crown }

const doDont = [
  { type: 'do', text: 'Simpan diamond untuk pack yang berisi kartu theme yang kamu butuhkan.' },
  { type: 'do', text: 'Amankan headphone gratis dari misi harian dan regenerasi tiap 5 menit.' },
  { type: 'do', text: 'Pakai RP saat event boost agar material lebih hemat.' },
  { type: 'dont', text: 'Jangan beli banyak pack reguler tanpa target kartu yang jelas.' },
  { type: 'dont', text: 'Jangan habiskan RP untuk kartu grade rendah yang sebentar lagi diganti.' },
  { type: 'dont', text: 'Jangan membeli slot inventory sebelum benar-benar penuh.' },
]

export default function Economy() {
  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Progression"
        title="Mata Uang & Ekonomi Game"
        description="Headphone, diamond, RP, Dalcom Coin, dan Arena Coin—masing-masing punya peran dan sumber berbeda."
        icon={Coins}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {currencies.map((currency) => {
          const Icon = icons[currency.icon] || Coins
          return (
            <Panel key={currency.name} className="glass-hover relative overflow-hidden p-5">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-40 blur-2xl" style={{ background: currency.color }} />
              <div className="relative">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${currency.color}1f`, color: currency.color }}><Icon size={20} /></div>
                <h3 className="font-display text-base font-bold text-white">{currency.name}</h3>
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">Sumber</div>
                    <p className="text-xs leading-relaxed text-slate-300">{currency.source}</p>
                  </div>
                  <div className="border-t border-white/5 pt-3">
                    <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">Fungsi</div>
                    <p className="text-xs leading-relaxed text-slate-300">{currency.use}</p>
                  </div>
                </div>
              </div>
            </Panel>
          )
        })}
      </div>

      <section className="mt-12">
        <SectionTitle title="Headphone: tiket utama" subtitle="Tanpa headphone, tidak ada lagu yang bisa dimainkan." icon={Headphones} />
        <Panel className="grid gap-6 p-6 md:grid-cols-3 md:items-center">
          {[
            { value: '1', label: 'Headphone per lagu' },
            { value: '5 menit', label: 'Regenerasi 1 headphone' },
            { value: '20', label: 'Batas penyimpanan' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="font-display text-2xl font-extrabold text-white">{item.value}</div>
              <div className="mt-1 text-xs text-slate-400">{item.label}</div>
            </div>
          ))}
        </Panel>
        <div className="mt-5"><Callout title="Tips" tone="cyan">Karena batasnya 20, jangan biarkan headphone penuh—pakai sebelum tidur atau saat senggang supaya regenerasi tidak terbuang.</Callout></div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Pengelolaan sumber daya" icon={TrendingUp} />
        <div className="grid gap-4 md:grid-cols-2">
          <Panel className="p-6">
            <div className="mb-4 flex items-center gap-2 text-emerald-300"><Sparkles size={17} /><h3 className="font-display font-bold text-white">Lakukan</h3></div>
            <ul className="space-y-3">
              {doDont.filter((d) => d.type === 'do').map((d) => <li key={d.text} className="flex gap-3 text-sm text-slate-300"><span className="text-emerald-400">✓</span>{d.text}</li>)}
            </ul>
          </Panel>
          <Panel className="p-6">
            <div className="mb-4 flex items-center gap-2 text-rose-300"><Sparkles size={17} /><h3 className="font-display font-bold text-white">Hindari</h3></div>
            <ul className="space-y-3">
              {doDont.filter((d) => d.type === 'dont').map((d) => <li key={d.text} className="flex gap-3 text-sm text-slate-300"><span className="text-rose-400">✕</span>{d.text}</li>)}
            </ul>
          </Panel>
        </div>
      </section>

      <Panel className="mt-10 flex flex-wrap items-center justify-between gap-4 border-violet-400/20 bg-violet-500/[0.07] p-6">
        <div><div className="font-display text-lg font-bold text-white">Skor naik bareng kartu</div><p className="mt-1 text-sm text-slate-400">Pelajari cara memakai RP secara efisien di halaman kartu.</p></div>
        <Badge color="#a78bfa">RP = bahan bakar kartu</Badge>
      </Panel>
    </div>
  )
}
