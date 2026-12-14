import { Eye, EyeOff, Menu, Search, X } from 'lucide-react'
import { useState } from 'react'

interface NavbarProps {
  accentHex: string
  activeModelName: string
  activeModelEngine: string
  configuratorMode: boolean
  onToggleConfiguratorMode: () => void
  onOpenReserve: () => void
  onOpenSearch: () => void
  onNavigate: (sectionId: string) => void
}

const NAV_ITEMS = [
  { id: 'fleet', label: 'MODELS' },
  { id: 'configurator', label: 'CONFIGURATOR' },
  { id: 'performance', label: 'PERFORMANCE' },
  { id: 'heritage', label: 'HERITAGE' },
]

export function Navbar({
  accentHex,
  activeModelName,
  activeModelEngine,
  configuratorMode,
  onToggleConfiguratorMode,
  onOpenReserve,
  onOpenSearch,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-3.5 sm:px-8 sm:pt-4">
      <div className="glass-hud carbon-weave hex-clip-sm relative mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
        <div className="luxury-gold-line pointer-events-none absolute inset-x-10 bottom-0 h-[1px]" />
        {/* Authentic Lamborghini Shield Brand Emblem */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="group flex items-center gap-3 text-left"
        >
          <img
            src="/images/lamborghini-logo.png"
            alt="Automobili Lamborghini Crest"
            className="h-9 w-auto shrink-0 object-contain drop-shadow-[0_0_12px_rgba(255,215,0,0.35)] transition-transform duration-300 group-hover:scale-105"
          />
          <div>
            <span className="block font-display text-xs font-bold tracking-[0.26em] text-white sm:text-sm">
              LAMBORGHINI
            </span>
            <span className="block max-w-[190px] truncate font-tech text-[10px] tracking-[0.24em] text-zinc-400 xl:max-w-[260px]">
              {activeModelName.toUpperCase()} • {activeModelEngine}
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="group relative font-display text-[11px] font-medium tracking-[0.24em] text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
              <span
                className="absolute -bottom-1 left-0 h-[1.5px] w-0 transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: accentHex }}
              />
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search all Lamborghini models"
            className="hex-clip-sm flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-tech text-xs font-semibold tracking-[0.2em] text-zinc-200 transition-all hover:border-white/35 hover:bg-white/10"
          >
            <Search className="h-3.5 w-3.5" style={{ color: accentHex }} />
            <span className="hidden sm:inline">SEARCH</span>
          </button>

          <button
            type="button"
            onClick={onToggleConfiguratorMode}
            title={configuratorMode ? 'Show Editorial HUD' : 'Unobstructed 3D Mode'}
            className="hex-clip-sm flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-tech text-xs font-semibold tracking-[0.2em] text-zinc-200 transition-all hover:border-white/35 hover:bg-white/10"
          >
            {configuratorMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">
              {configuratorMode ? 'SHOW HUD' : '3D FOCUS'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenReserve}
            className="hex-clip-sm px-3.5 py-1.5 font-display text-[10px] font-bold tracking-[0.22em] text-black transition-all hover:brightness-110 sm:px-4 sm:py-2 sm:text-[11px]"
            style={{
              backgroundColor: accentHex,
              boxShadow: `0 0 22px ${accentHex}44`,
            }}
          >
            RESERVE
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center border border-white/15 bg-white/5 text-zinc-200 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="glass-hud hex-clip-sm mx-auto mt-2 flex max-w-7xl flex-col gap-1 p-3 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="px-3 py-2.5 text-left font-display text-xs tracking-[0.24em] text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
