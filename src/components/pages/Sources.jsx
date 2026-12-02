import { ExternalLink, ShieldCheck, Info, Heart } from 'lucide-react'
import { PageHeader, SectionTitle, Panel, Badge, Callout } from '../UI'
import { sources } from '../../data/game'

export default function Sources() {
  return (
    <div className="fade-in">
      <PageHeader
        eyebrow="Lainnya"
        title="Sumber Data"
        description="Wiki ini disusun dari referensi publik. Berikut tautan yang dipakai untuk menyusun informasi."
        icon={ExternalLink}
      />

      <div className="mb-8"><Callout title="Catatan penting" tone="amber">SSM Wiki adalah proyek penggemar non-resmi dan tidak berafiliasi dengan SM Entertainment maupun Dalcomsoft. Nama lagu, grup, dan kartu adalah hak milik pemiliknya masing-masing.</Callout></div>

      <SectionTitle title="Referensi utama" icon={ShieldCheck} />
      <div className="grid gap-3 md:grid-cols-2">
        {sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="glass glass-hover group flex items-start gap-4 rounded-2xl p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300"><ExternalLink size={17} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-bold text-white transition group-hover:text-violet-200">{source.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{source.note}</p>
              <div className="mt-2 truncate text-[11px] text-violet-300/70">{source.url}</div>
            </div>
          </a>
        ))}
      </div>

      <section className="mt-12">
        <SectionTitle title="Tentang data di wiki ini" icon={Info} />
        <Panel className="space-y-4 p-6 text-sm leading-relaxed text-slate-300">
          <p>
            Informasi dasar seperti tahun rilis, pengembang, daftar artis, dan sistem liga diambil dari
            Wikipedia serta deskripsi resmi di Google Play dan App Store. Mekanik kartu, misi, dan challenge
            dirangkum dari panduan komunitas (Reddit, Fandom, NamuWiki).
          </p>
          <p>
            Angka seperti jumlah lagu dan kartu bisa berubah mengikuti update mingguan. Level lagu pada halaman
            <strong className="text-white"> Daftar Lagu</strong> adalah estimasi komunitas, bukan data resmi dari Dalcomsoft.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge color="#a78bfa">Non-resmi</Badge>
            <Badge color="#38bdf8">Diperbarui 2026</Badge>
            <Badge color="#f472b6">Dibuat untuk penggemar</Badge>
          </div>
        </Panel>
      </section>

      <Panel className="mt-10 flex items-center gap-4 border-white/5 bg-white/[0.02] p-6">
        <Heart size={20} className="shrink-0 text-fuchsia-400" />
        <p className="text-sm text-slate-400">Kalau kamu menemukan data yang sudah usang, pertimbangkan untuk mengoreksi atau melaporkannya ke komunitas.</p>
      </Panel>
    </div>
  )
}
