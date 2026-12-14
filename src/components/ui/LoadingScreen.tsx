import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  sceneReady: boolean
  accentHex: string
}

export function LoadingScreen({ sceneReady, accentHex }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval)
          return 100
        }
        const cap = sceneReady ? 100 : 88
        const step = sceneReady ? Math.max(4, Math.ceil((100 - prev) * 0.28)) : Math.max(2, Math.ceil((cap - prev) * 0.14))
        return Math.min(cap, prev + step)
      })
    }, 45)

    return () => window.clearInterval(interval)
  }, [sceneReady])

  useEffect(() => {
    if (progress >= 100) {
      const timer = window.setTimeout(() => setDismissed(true), 420)
      return () => window.clearTimeout(timer)
    }
  }, [progress])

  if (dismissed) return null

  const statusText =
    progress < 35
      ? 'CALIBRATING STUDIO OPTICS'
      : progress < 72
        ? 'ASSEMBLING CARBON MONOFUSELAGE'
        : progress < 100
          ? 'IGNITING HYBRID V12 TELEMETRY'
          : 'ATELIER READY'

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] transition-opacity duration-500 ${
        progress >= 100 ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="carbon-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative flex flex-col items-center gap-7 px-6">
        {/* Authentic Automobili Lamborghini Shield Crest */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div
            className="absolute inset-1 rounded-full opacity-30 blur-xl"
            style={{ backgroundColor: accentHex }}
          />
          <img
            src="/images/lamborghini-logo.png"
            alt="Automobili Lamborghini Official Crest"
            className="relative h-24 w-auto object-contain drop-shadow-[0_0_24px_rgba(255,215,0,0.45)]"
          />
        </div>

        <div className="text-center">
          <p className="font-tech text-xs tracking-[0.42em] text-zinc-400">
            AUTOMOBILI LAMBORGHINI • SANT&apos;AGATA BOLOGNESE
          </p>
          <div className="mt-2 flex items-baseline justify-center gap-1 font-display text-5xl font-bold tracking-[0.14em] text-white sm:text-6xl">
            <span>{String(progress).padStart(2, '0')}</span>
            <span className="text-xl font-medium" style={{ color: accentHex }}>
              %
            </span>
          </div>
        </div>

        {/* Sleek geometric progress bar */}
        <div className="w-64 sm:w-80">
          <div className="h-[2px] w-full overflow-hidden bg-zinc-800">
            <div
              className="h-full transition-all duration-100"
              style={{
                width: `${progress}%`,
                backgroundColor: accentHex,
                boxShadow: `0 0 14px ${accentHex}`,
              }}
            />
          </div>
          <p className="mt-3 text-center font-tech text-[11px] tracking-[0.34em] text-zinc-500">
            {statusText}
          </p>
        </div>
      </div>
    </div>
  )
}
