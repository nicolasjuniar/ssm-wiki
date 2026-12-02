import { Sparkles, ArrowUpRight, Info, ChevronRight } from 'lucide-react'

export function PageHeader({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="fade-in mb-9">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300 sm:flex">
            <Icon size={26} strokeWidth={1.8} />
          </div>
        )}
        <div>
          {eyebrow && (
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-violet-300/80">
              <Sparkles size={12} /> {eyebrow}
            </div>
          )}
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2.6rem] sm:leading-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-400">{description}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export function SectionTitle({ title, subtitle, icon: Icon, right }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-300">
            <Icon size={17} />
          </span>
        )}
        <div>
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {right}
    </div>
  )
}

export function Panel({ children, className = '', glow = false, ...props }) {
  return (
    <div
      className={`glass rounded-2xl ${glow ? 'shadow-[0_0_40px_-18px_rgba(139,92,246,0.55)]' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function Badge({ children, color = '#a78bfa', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${className}`}
      style={{ color, borderColor: `${color}44`, background: `${color}14` }}
    >
      {children}
    </span>
  )
}

export function Stat({ value, label, icon: Icon, color = '#a78bfa' }) {
  return (
    <Panel className="glass-hover relative overflow-hidden p-5">
      <div className="absolute -right-4 -top-5 h-20 w-20 rounded-full blur-2xl" style={{ background: `${color}33` }} />
      <div className="relative">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: `${color}1f`, color }}>
          <Icon size={18} />
        </div>
        <div className="font-display text-2xl font-extrabold text-white">{value}</div>
        <div className="mt-0.5 text-xs font-medium text-slate-400">{label}</div>
      </div>
    </Panel>
  )
}

export function Callout({ children, title = 'Catatan', tone = 'violet' }) {
  const tones = {
    violet: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
    amber: 'border-amber-400/25 bg-amber-500/10 text-amber-200',
    cyan: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-200',
  }
  return (
    <div className={`flex gap-3 rounded-xl border px-4 py-3 text-sm ${tones[tone]}`}>
      <Info size={17} className="mt-0.5 shrink-0" />
      <div><strong className="font-bold">{title}.</strong> <span className="opacity-85">{children}</span></div>
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Cari...', className = '' }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-xl border border-white/10 bg-black/25 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/15 ${className}`}
    />
  )
}

export function FilterChips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            value === option
              ? 'border-violet-400/60 bg-violet-500/20 text-violet-200 shadow-[0_0_16px_-6px_rgba(139,92,246,0.8)]'
              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function LevelBar({ level, max = 15, color = '#c084fc' }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${(level / max) * 100}%`, background: color }} />
      </div>
      <span className="font-display text-xs font-bold" style={{ color }}>{level}</span>
    </div>
  )
}

export function ExternalLinkItem({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1 font-semibold text-violet-300 transition hover:text-violet-200"
    >
      {children} <ArrowUpRight size={13} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  )
}

export function NextPageLink({ to, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group mt-8 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition hover:border-violet-400/40 hover:bg-violet-500/10"
    >
      <span className="text-sm text-slate-400">Halaman berikutnya</span>
      <span className="flex items-center gap-2 font-semibold text-white transition group-hover:text-violet-200">
        {label} <ChevronRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </button>
  )
}
