import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, Gauge, Zap } from 'lucide-react'
import type { PerformanceStat } from '../../data/config'
import type { LamborghiniModel } from '../../data/models'

interface PerformanceHUDProps {
  activeModel: LamborghiniModel
  accentHex: string
  onFocusSpecs: () => void
}

type DriveMode = 'STRADA' | 'SPORT' | 'CORSA'

function AnimatedCounter({
  stat,
  active,
  accentHex,
}: {
  stat: PerformanceStat
  active: boolean
  accentHex: string
}) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!active) return
    let rafId = 0
    const duration = 950
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(stat.value * eased)
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, stat.value])

  const formatted = stat.decimals
    ? display.toFixed(stat.decimals)
    : Math.round(display).toLocaleString('en-US')

  return (
    <div className="glass-hud hex-clip-sm group relative overflow-hidden p-5 transition-all duration-300 hover:border-white/25">
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-12 transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: accentHex }}
      />
      <p className="font-tech text-[11px] font-semibold tracking-[0.28em] text-zinc-400">
        {stat.label}
      </p>
      <div className="mt-2 flex items-baseline gap-1 font-display text-3xl font-bold tracking-wider text-white sm:text-4xl">
        {stat.prefix && (
          <span style={{ color: accentHex }} className="text-2xl">
            {stat.prefix}
          </span>
        )}
        <span>{formatted}</span>
        <span className="text-sm font-medium tracking-[0.18em] text-zinc-400">
          {stat.suffix}
        </span>
      </div>
      <p className="mt-2 font-sans text-xs text-zinc-400">{stat.sublabel}</p>
    </div>
  )
}

export function PerformanceHUD({
  activeModel,
  accentHex,
  onFocusSpecs,
}: PerformanceHUDProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [mode, setMode] = useState<DriveMode>('CORSA')

  const dynamicStats = useMemo<PerformanceStat[]>(
    () => [
      {
        id: 'accel',
        label: '0–100 KM/H',
        value: activeModel.zeroToHundred,
        decimals: 1,
        suffix: 's',
        sublabel: activeModel.drivetrain,
      },
      {
        id: 'top-speed',
        label: 'TOP SPEED',
        value: activeModel.topSpeed,
        prefix: activeModel.topSpeed >= 350 ? '>' : '',
        suffix: ' km/h',
        sublabel: 'Aerodynamic V-Max Telemetry',
      },
      {
        id: 'power',
        label: 'MAX OUTPUT',
        value: activeModel.powerCv,
        suffix: ' CV',
        sublabel: activeModel.engine,
      },
      {
        id: 'redline',
        label: 'ENGINE REDLINE',
        value: activeModel.redline,
        suffix: ' RPM',
        sublabel: `${activeModel.weightKg.toLocaleString()} kg Dry Weight`,
      },
    ],
    [activeModel],
  )

  const driveModes = useMemo(
    () => ({
      STRADA: {
        cv: `${Math.round(activeModel.powerCv * 0.86)} CV`,
        aero: 'Low Drag',
        suspension: 'GT Comfort',
        desc: `Refined grand-touring calibration tailored for the ${activeModel.name} with balanced torque delivery.`,
      },
      SPORT: {
        cv: `${Math.round(activeModel.powerCv * 0.93)} CV`,
        aero: 'Adaptive Mid',
        suspension: 'Track Firm',
        desc: `Sharpened throttle response, rapid gearshifts, and heightened ${activeModel.engine} acoustics.`,
      },
      CORSA: {
        cv: `${activeModel.powerCv.toLocaleString()} CV`,
        aero: 'Maximum Downforce',
        suspension: 'Race Stiff',
        desc: `Unrestricted ${activeModel.powerCv.toLocaleString()} CV output calibrated for maximum circuit velocity.`,
      },
    }),
    [activeModel],
  )

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            onFocusSpecs()
          }
        })
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [onFocusSpecs])

  const currentMode = driveModes[mode]

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="pointer-events-none relative z-10 flex min-h-screen items-center px-4 py-28 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="pointer-events-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md">
            <Activity className="h-3.5 w-3.5" style={{ color: accentHex }} />
            <span className="font-tech text-[11px] font-semibold tracking-[0.34em] text-zinc-300">
              LIVE PERFORMANCE TELEMETRY • {activeModel.name.toUpperCase()}
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold tracking-[0.12em] text-white sm:text-5xl">
            {activeModel.powerCv.toLocaleString()} CV • {activeModel.engine.toUpperCase()}
          </h2>
          <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            {activeModel.description}
          </p>

          {/* Animated Telemetry Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {dynamicStats.map((stat) => (
              <AnimatedCounter
                key={`${activeModel.id}-${stat.id}`}
                stat={stat}
                active={inView}
                accentHex={accentHex}
              />
            ))}
          </div>

          {/* Interactive ANIMA Drive Mode Selector */}
          <div className="glass-hud hex-clip mt-6 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4" style={{ color: accentHex }} />
                <span className="font-tech text-xs font-semibold tracking-[0.3em] text-zinc-300">
                  ANIMA DRIVE CALIBRATION
                </span>
              </div>
              <div className="flex gap-2">
                {(['STRADA', 'SPORT', 'CORSA'] as DriveMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`hex-clip-sm px-3.5 py-1.5 font-display text-[10px] font-bold tracking-[0.22em] transition-all ${
                      mode === m
                        ? 'text-black'
                        : 'border border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                    style={
                      mode === m
                        ? {
                            backgroundColor: accentHex,
                            boxShadow: `0 0 18px ${accentHex}55`,
                          }
                        : undefined
                    }
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-3 font-sans text-xs text-zinc-300">{currentMode.desc}</p>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
              <div>
                <span className="block font-tech text-[10px] tracking-[0.26em] text-zinc-500">
                  OUTPUT
                </span>
                <span className="mt-0.5 flex items-center gap-1 font-display text-sm font-semibold text-white">
                  <Zap className="h-3 w-3" style={{ color: accentHex }} />
                  {currentMode.cv}
                </span>
              </div>
              <div>
                <span className="block font-tech text-[10px] tracking-[0.26em] text-zinc-500">
                  ACTIVE AERO
                </span>
                <span className="mt-0.5 block font-display text-sm font-semibold text-white">
                  {currentMode.aero}
                </span>
              </div>
              <div>
                <span className="block font-tech text-[10px] tracking-[0.26em] text-zinc-500">
                  CHASSIS
                </span>
                <span className="mt-0.5 block font-display text-sm font-semibold text-white">
                  {currentMode.suspension}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
