import {
  Sparkles, CalendarDays, Smartphone, Globe2, Building2, Users, Music2, Layers,
  ExternalLink, ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader, SectionTitle, Panel, Stat, Callout, Badge, ExternalLinkItem } from '../UI'
import { artistCount } from '../../data/artists'

const timeline = [
  { year: '2014', title: 'Peluncuran', desc: 'Rilis Agustus 2014 di Google Play, hasil kolaborasi SM Entertainment dan Dalcomsoft.' },
  { year: '2015', title: 'Ekspansi global', desc: 'Daum Kakao ikut mempublikasikan; game mulai menyasar pasar Asia dan Amerika.' },
  { year: '2017', title: 'Semua lagu terbuka', desc: 'Sistem unlock berurutan dihapus—hampir seluruh lagu langsung bisa dimainkan.' },
  { year: '2018', title: '10 juta download', desc: 'Game menembus 10 juta unduhan global pada Mei 2018.' },
  { year: '2020', title: 'Era NCT & aespa', desc: 'Katalog lagu dan kartu terus bertambah seiring comeback artis SM.' },
  { year: '2025–26', title: 'Generasi baru', desc: 'RIIZE, NCT WISH, Hearts2Hearts, dan nævis bergabung; katalog melampaui 1.400 lagu.' },
]

const facts = [
  { icon: Building2, label: 'Pengembang', value: 'Dalcomsoft, Inc.' },
  { icon: Globe2, label: 'Penerbit', value: 'SM Entertainment / Daum Kakao' },
  { icon: Smartphone, label: 'Platform', value: 'iOS & Android' },
  { icon: CalendarDays, label: 'Rilis', value: '15 Agustus 2014' },
  { icon: Music2, label: 'Genre', value: 'Music / Rhythm game' },
  { icon: Users, label: 'Bahasa', value: 'EN, KO, ES, PT, ID, TR' },
]

export default function Overview() {
  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Pengantar"
        title="Sekilas SuperStar SMTOWN"
        description="Rhythm game resmi SM Entertainment yang mengubah katalog lagu K-pop jadi koleksi kartu dan persaingan skor mingguan."
        icon={Sparkles}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value="2014" label="Tahun rilis perdana" icon={CalendarDays} color="#a78bfa" />
        <Stat value="1.400+" label="Lagu di game" icon={Music2} color="#f472b6" />
        <Stat value={artistCount + '+' } label="Artis terdata di wiki" icon={Users} color="#38bdf8" />
        <Stat value="4.500+" label="Jenis kartu" icon={Layers} color="#fbbf24" />
      </div>

      <section className="mt-12">
        <SectionTitle title="Apa itu SSM?" icon={Sparkles} />
        <Panel className="p-6">
          <div className="grid gap-5 leading-relaxed text-slate-300 md:grid-cols-2">
            <p>
              <strong className="text-white">SuperStar SMTOWN</strong> adalah game ritme Korea Selatan yang dikembangkan oleh
              Dalcomsoft. Pemain menekan not berwarna yang jatuh tepat di garis penilaian mengikuti lagu-lagu
              dari artis SM Entertainment—mulai dari BoA, TVXQ!, Super Junior, Girls’ Generation, SHINee,
              EXO, Red Velvet, NCT, hingga aespa dan grup terbaru.
            </p>
            <p>
              Daya tarik utamanya bukan cuma ritme: setiap artis punya <strong className="text-white">kartu (Star Cards)</strong> yang
              bisa dikumpulkan dan ditingkatkan. Kartu yang dipasang menentukan skor, jadi koleksi dan timing
              berjalan berdampingan. Pemain lalu bersaing di liga mingguan untuk meraih peringkat lebih tinggi.
            </p>
          </div>
          <div className="mt-6">
            <Callout title="Angka bisa berubah" tone="cyan">
              Jumlah lagu dan kartu bertambah tiap update. Angka di wiki ini mengikuti data publik terbaru yang dapat
              diverifikasi (Google Play menyebut 100+ artis, 1.400+ lagu, dan 4.500+ kartu).
            </Callout>
          </div>
        </Panel>
      </section>

      <section className="mt-12">
        <SectionTitle title="Fakta dasar" icon={Globe2} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <Panel key={fact.label} className="glass-hover flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300"><fact.icon size={18} /></div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{fact.label}</div>
                <div className="truncate text-sm font-semibold text-white">{fact.value}</div>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Perjalanan singkat" subtitle="Dari peluncuran hingga era sekarang." icon={CalendarDays} />
        <Panel className="relative overflow-hidden p-6 sm:p-8">
          <div className="absolute bottom-0 left-9 top-0 w-px bg-gradient-to-b from-violet-400/60 via-fuchsia-400/30 to-transparent" />
          <div className="space-y-7">
            {timeline.map((item) => (
              <div key={item.year} className="relative flex gap-5 pl-0">
                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-[#141025]">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                </div>
                <div className="pb-1">
                  <div className="font-display text-sm font-extrabold text-violet-300">{item.year}</div>
                  <div className="mt-0.5 font-semibold text-white">{item.title}</div>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-12">
        <SectionTitle title="Kenapa orang betah main?" icon={Users} />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: 'Katalog artis lengkap', desc: 'Lagu debut sampai comeback terbaru, plus unit dan proyek spesial seperti SM Station & SM the Ballad.', color: '#a78bfa' },
            { title: 'Koleksi kartu', desc: 'Tiap anggota punya kartu dengan theme berbeda. Melengkapi deck jadi bagian dari kesenangan tersendiri.', color: '#f472b6' },
            { title: 'Persaingan sehat', desc: 'Liga mingguan, SUPERSTAR League, dan Master Arena memberi alasan untuk terus memperbaiki skor.', color: '#38bdf8' },
          ].map((item) => (
            <Panel key={item.title} className="glass-hover p-5">
              <div className="mb-3 h-1 w-12 rounded-full" style={{ background: item.color }} />
              <h3 className="font-display font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </Panel>
          ))}
        </div>
      </section>

      <Panel className="mt-12 flex flex-wrap items-center justify-between gap-4 border-violet-400/20 bg-violet-500/[0.07] p-6">
        <div>
          <div className="font-display text-lg font-bold text-white">Lanjut baca?</div>
          <p className="mt-1 text-sm text-slate-400">Pelajari mekanik dasar supaya skor kamu langsung naik.</p>
        </div>
        <Link to="/gameplay" className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-500">
          Cara bermain <ArrowRight size={15} />
        </Link>
      </Panel>

      <div className="mt-8 flex flex-wrap gap-2">
        <Badge color="#a78bfa">Sumber: Wikipedia</Badge>
        <Badge color="#38bdf8">Sumber: Google Play</Badge>
        <ExternalLinkItem href="https://en.wikipedia.org/wiki/SuperStar_SM_Town">Baca artikel Wikipedia</ExternalLinkItem>
      </div>
    </div>
  )
}
