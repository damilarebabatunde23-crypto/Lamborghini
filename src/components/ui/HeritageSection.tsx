import { ArrowUpRight, Shield } from 'lucide-react'

interface HeritageSectionProps {
  accentHex: string
  onOpenReserve: () => void
  onLaunchConfigurator: () => void
}

const TIMELINE = [
  { year: '1966', model: 'MIURA P400', note: 'Invented the mid-engine V12 supercar silhouette.' },
  { year: '1974', model: 'COUNTACH LP400', note: 'Introduced the wedge profile and upward scissor doors.' },
  { year: '2011', model: 'AVENTADOR LP 700-4', note: 'Full carbon-fiber monocoque V12 flagship architecture.' },
  { year: '2026', model: 'REVUELTO HPEV', note: '1,015 CV naturally aspirated V12 electrified for the future.' },
]

export function HeritageSection({
  accentHex,
  onOpenReserve,
  onLaunchConfigurator,
}: HeritageSectionProps) {
  return (
    <section
      id="heritage"
      className="pointer-events-none relative z-10 flex min-h-screen flex-col justify-end px-4 pt-24 pb-36 sm:px-8 sm:pb-32"
    >
      <div className="pointer-events-auto mx-auto w-full max-w-7xl">
        <div className="glass-hud hex-clip p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" style={{ color: accentHex }} />
                <span className="font-tech text-xs font-semibold tracking-[0.36em] text-zinc-400">
                  HERITAGE • SANT&apos;AGATA BOLOGNESE SINCE 1963
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[0.12em] text-white sm:text-5xl">
                SIXTY YEARS OF V12 DEFIANCE
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onLaunchConfigurator}
                className="hex-clip-sm border border-white/20 bg-white/5 px-5 py-3 font-display text-[11px] font-semibold tracking-[0.22em] text-white transition-all hover:border-white/40 hover:bg-white/10"
              >
                INSPECT IN 3D
              </button>
              <button
                type="button"
                onClick={onOpenReserve}
                className="hex-clip-sm flex items-center gap-2 px-6 py-3 font-display text-[11px] font-bold tracking-[0.22em] text-black transition-all hover:brightness-110"
                style={{
                  backgroundColor: accentHex,
                  boxShadow: `0 0 28px ${accentHex}44`,
                }}
              >
                <span>BOOK PRIVATE VIEWING</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* V12 Lineage Timeline */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((item, idx) => (
              <div
                key={item.year}
                className="border border-white/10 bg-black/40 p-4 transition-colors hover:border-white/25"
              >
                <span
                  className="font-display text-2xl font-bold tracking-widest"
                  style={{ color: idx === TIMELINE.length - 1 ? accentHex : '#ffffff' }}
                >
                  {item.year}
                </span>
                <h3 className="mt-1 font-tech text-sm font-bold tracking-[0.24em] text-zinc-200">
                  {item.model}
                </h3>
                <p className="mt-2 font-sans text-xs leading-relaxed text-zinc-400">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 font-tech text-[11px] tracking-[0.24em] text-zinc-500 sm:flex-row">
            <span>AUTOMOBILI LAMBORGHINI S.P.A. — INTERACTIVE 3D ATELIER CONCEPT</span>
            <span>WLTP COMBINED • 1,015 CV HYBRID V12</span>
          </div>
        </div>
      </div>
    </section>
  )
}
