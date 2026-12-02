import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Home, Sparkles, Gamepad2, Layers, Users, Music2, Trophy, ListChecks, Coins,
  Lightbulb, BookOpen, ExternalLink, Search, Menu, X, Disc3, Command, CornerDownLeft,
} from 'lucide-react'
import { navGroups, pageTitles } from '../data/nav'
import { artists } from '../data/artists'
import { songs } from '../data/songs'
import { glossary, tips } from '../data/game'

const icons = {
  Home, Sparkles, Gamepad2, Layers, Users, Music2, Trophy, ListChecks, Coins,
  Lightbulb, BookOpen, ExternalLink,
}

function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_6px_24px_-6px_rgba(168,85,247,0.9)]">
        <Disc3 size={22} className="text-white" strokeWidth={2.2} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0a0914] bg-cyan-300" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-display text-[17px] font-extrabold tracking-wide text-white">
            SSM<span className="gradient-text">WIKI</span>
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">SuperStar SMTOWN</div>
        </div>
      )}
    </div>
  )
}

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-6"><Logo /></div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">{group.label}</div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = icons[item.icon] || Sparkles
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-violet-500/20 to-fuchsia-500/[0.06] text-white shadow-[inset_0_0_0_1px_rgba(167,139,250,0.2)]'
                          : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient-to-b from-violet-400 to-fuchsia-400" />}
                        <Icon size={17} className={isActive ? 'text-violet-300' : 'text-slate-500 transition group-hover:text-violet-300'} strokeWidth={1.9} />
                        {item.label}
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-white/5 px-5 py-4">
        <p className="text-[11px] leading-relaxed text-slate-600">
          Wiki komunitas non-resmi. Data bersumber dari referensi publik.
        </p>
      </div>
    </div>
  )
}

function buildSearchIndex() {
  const index = []
  navGroups.forEach((group) => group.items.forEach((item) => {
    if (item.path !== '/') index.push({ title: item.label, type: 'Halaman', path: item.path, desc: group.label.toLowerCase() })
  }))
  artists.forEach((a) => index.push({
    title: a.name, type: 'Artis', path: '/artists',
    desc: `${a.type} • debut ${a.debut}`, keywords: a.hits.join(' '),
  }))
  songs.forEach((s) => index.push({
    title: s.title, type: 'Lagu', path: '/songs',
    desc: `${s.artist} • Hard lv.${s.level}`, keywords: `${s.artist} ${s.album}`,
  }))
  glossary.forEach((g) => index.push({ title: g.term, type: 'Glosarium', path: '/glossary', desc: g.def.slice(0, 80) }))
  tips.forEach((t) => index.push({ title: t.q, type: 'Tips', path: '/tips', desc: t.a.slice(0, 80) }))
  return index
}

function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const index = useMemo(buildSearchIndex, [])

  useEffect(() => { if (open) setQuery('') }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.filter((i) => i.type === 'Halaman').slice(0, 6)
    return index.filter((i) => `${i.title} ${i.desc} ${i.keywords || ''}`.toLowerCase().includes(q)).slice(0, 12)
  }, [query, index])

  if (!open) return null

  const go = (path) => { navigate(path); onClose() }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div className="glass w-full max-w-xl overflow-hidden rounded-2xl border-white/15 shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search size={18} className="text-violet-300" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) go(results[0].path); if (e.key === 'Escape') onClose() }}
            placeholder="Cari artis, lagu, tips, atau halaman..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">ESC</kbd>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">Tidak ada hasil untuk “{query}”</div>
          ) : results.map((result, i) => (
            <button
              key={`${result.type}-${result.title}-${i}`}
              onClick={() => go(result.path)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-violet-500/10"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-violet-300">
                <CornerDownLeft size={14} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-white">{result.title}</div>
                <div className="truncate text-xs text-slate-500">{result.desc}</div>
              </div>
              <span className="shrink-0 rounded-md border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-400">{result.type}</span>
            </button>
          ))}
        </div>
        <div className="border-t border-white/10 px-4 py-2.5 text-[11px] text-slate-500">
          Tekan <kbd className="rounded border border-white/10 px-1">Enter</kbd> untuk membuka hasil pertama
        </div>
      </div>
    </div>
  )
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => { setSidebarOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true) }
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const current = pageTitles[location.pathname] || 'SSM Wiki'

  return (
    <div className="app-bg min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-white/[0.07] bg-[#0b0916]/90 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onMouseDown={() => setSidebarOpen(false)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <aside className="absolute inset-y-0 left-0 w-[264px] border-r border-white/10 bg-[#0b0916]" onMouseDown={(e) => e.stopPropagation()}>
            <button onClick={() => setSidebarOpen(false)} className="absolute right-3 top-5 z-10 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"><X size={18} /></button>
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      <div className="relative z-10 lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0b0916]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-10">
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden"><Menu size={20} /></button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-slate-500 sm:inline">Wiki</span>
              <span className="hidden text-slate-600 sm:inline">/</span>
              <span className="truncate font-semibold text-white">{current}</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 md:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Update 2026
              </span>
              <button
                onClick={() => setSearchOpen(true)}
                className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-violet-400/40 hover:text-white"
              >
                <Search size={15} />
                <span className="hidden sm:inline">Cari di wiki...</span>
                <kbd className="hidden items-center gap-0.5 rounded border border-white/10 bg-black/30 px-1.5 py-0.5 text-[10px] sm:flex"><Command size={10} />K</kbd>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
          <Outlet />
        </main>

        <footer className="mx-auto max-w-6xl border-t border-white/[0.07] px-4 py-8 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Logo compact />
            <p className="text-xs text-slate-600">Wiki komunitas non-resmi · Dibuat dengan data dari Wikipedia, Google Play, dan komunitas SSM.</p>
          </div>
        </footer>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
