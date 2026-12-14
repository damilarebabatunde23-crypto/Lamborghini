import { useEffect, useMemo, useRef, useState } from 'react'
import type { CameraPresetId, PaintOption } from '../../data/config'
import type { LamborghiniModel } from '../../data/models'

interface RealLamborghiniStudioProps {
  activeModel: LamborghiniModel
  paint: PaintOption
  activePreset: CameraPresetId
  lightsOn: boolean
  doorsOpen: boolean
  aeroDeployed: boolean
  isRevving: boolean
  configuratorMode: boolean
  onSceneReady?: () => void
}

const PRESET_TRANSFORMS: Record<
  CameraPresetId,
  { scale: number; x: number; y: number; rx: number; ry: number; origin: string }
> = {
  exterior: { scale: 1.04, x: 0, y: 0, rx: 0, ry: 0, origin: '50% 52%' },
  side: { scale: 1.06, x: 0, y: 0, rx: 0.5, ry: -2, origin: '50% 54%' },
  rear: { scale: 1.06, x: 0, y: 0, rx: -1, ry: 2, origin: '50% 54%' },
  cockpit: { scale: 1.05, x: 0, y: 0, rx: 1, ry: 0, origin: '50% 50%' },
  specs: { scale: 1.08, x: 12, y: 0, rx: 0.8, ry: 2.5, origin: '54% 50%' },
  'aero-vents': { scale: 1.08, x: 0, y: 0, rx: -1, ry: 2.5, origin: '50% 52%' },
  'carbon-monocoque': { scale: 1.06, x: 0, y: 0, rx: -1, ry: -2, origin: '50% 54%' },
  'scissor-doors': { scale: 1.05, x: 0, y: 0, rx: 1, ry: 1.5, origin: '50% 50%' },
}

const PAINT_GRADE: Record<
  string,
  { filter: string; tintOpacity: number; blendMode: React.CSSProperties['mixBlendMode'] }
> = {
  'verde-mantis': {
    filter: 'contrast(1.12) saturate(1.18)',
    tintOpacity: 0.34,
    blendMode: 'color',
  },
  'giallo-orion': {
    filter: 'contrast(1.12) saturate(1.2)',
    tintOpacity: 0.32,
    blendMode: 'color',
  },
  'nero-aldebaran': {
    filter: 'contrast(1.24) saturate(0.32) brightness(0.78)',
    tintOpacity: 0.4,
    blendMode: 'multiply',
  },
  'arancio-borealis': {
    filter: 'contrast(1.14) saturate(1.22)',
    tintOpacity: 0.36,
    blendMode: 'color',
  },
  'bianco-monocerus': {
    filter: 'contrast(1.1) saturate(0.62) brightness(1.08)',
    tintOpacity: 0.22,
    blendMode: 'screen',
  },
}

export function RealLamborghiniStudio({
  activeModel,
  paint,
  activePreset,
  lightsOn,
  doorsOpen,
  aeroDeployed,
  isRevving,
  configuratorMode,
  onSceneReady,
}: RealLamborghiniStudioProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 })
  const [idleFloat, setIdleFloat] = useState({ rx: 0, ry: 0, y: 0 })
  const [userZoom, setUserZoom] = useState(1)
  const [dragging, setDragging] = useState(false)
  const dragStartRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null)
  const [revFx, setRevFx] = useState({ x: 0, y: 0, zoomPunch: 0, intensity: 0 })
  const [paintSweepKey, setPaintSweepKey] = useState(0)

  // Determine the exact authentic photograph for the current camera angle & door state
  const activeView = useMemo(() => {
    if (doorsOpen && activePreset !== 'cockpit') {
      return {
        src: '/images/views/doors-open.jpg',
        label: 'SCISSOR DOORS OPEN • 68° VERTICAL ARTICULATION',
        isInterior: false,
      }
    }
    switch (activePreset) {
      case 'side':
        return {
          src: '/images/views/side.jpg',
          label: 'SIDE PROFILE • AERODYNAMIC WEDGE SILHOUETTE',
          isInterior: false,
        }
      case 'rear':
        return {
          src: '/images/views/rear.jpg',
          label: 'REAR DIFFUSER • HEXAGONAL EXHAUST & Y-TAILLIGHTS',
          isInterior: false,
        }
      case 'cockpit':
        return {
          src:
            activeModel.id === 'revuelto'
              ? '/images/views/revuelto-cockpit.jpg'
              : '/images/views/cockpit.jpg',
          label: `${activeModel.name.toUpperCase()} • INTERIOR COCKPIT`,
          isInterior: true,
        }
      case 'aero-vents':
        return {
          src: '/images/views/aero-rear.jpg',
          label: 'ACTIVE AERO • REAR WING & CARBON DIFFUSER',
          isInterior: false,
        }
      case 'carbon-monocoque':
        return {
          src: '/images/views/monocoque.jpg',
          label: 'CARBON FIBER MONOCOQUE • CHASSIS ARCHITECTURE',
          isInterior: true,
        }
      case 'scissor-doors':
        return {
          src: '/images/views/doors-open.jpg',
          label: 'SCISSOR DOORS OPEN • 68° VERTICAL ARTICULATION',
          isInterior: false,
        }
      default:
        return {
          src: activeModel.image,
          label: `${activeModel.name.toUpperCase()} • EXTERIOR STUDIO`,
          isInterior: false,
        }
    }
  }, [activeModel.id, activeModel.image, activeModel.name, activePreset, doorsOpen])

  useEffect(() => {
    onSceneReady?.()
  }, [onSceneReady])

  // Trigger a sleek diagonal studio softbox light sweep whenever paint, model, or angle changes
  useEffect(() => {
    setPaintSweepKey((k) => k + 1)
  }, [paint.id, activeModel.id, activeView.src])

  // Reset user zoom when switching presets
  useEffect(() => {
    setUserZoom(1)
  }, [activePreset, doorsOpen])

  // Subtle continuous 3D studio breathing / floating orbit motion
  useEffect(() => {
    let raf = 0
    const loop = (now: number) => {
      const t = now * 0.001
      setIdleFloat({
        ry: Math.sin(t * 0.55) * 1.8,
        rx: Math.cos(t * 0.42) * 0.9,
        y: Math.sin(t * 0.8) * 3.0,
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Kinetic Engine Rev: double-blip camera shake + zoom punch + exhaust flame intensity
  useEffect(() => {
    if (!isRevving) {
      setRevFx({ x: 0, y: 0, zoomPunch: 0, intensity: 0 })
      return
    }
    let raf = 0
    const start = performance.now()
    const loop = (now: number) => {
      const t = (now - start) / 1000
      let env = 0
      if (t < 0.55) {
        env = Math.min(1, t / 0.4) * 0.85
      } else if (t < 0.9) {
        env = 0.85 - ((t - 0.55) / 0.35) * 0.4
      } else if (t < 1.38) {
        env = 0.45 + ((t - 0.9) / 0.45) * 0.55
      } else {
        env = Math.max(0, 1 - (t - 1.38) / 0.95)
      }
      setRevFx({
        x: Math.sin(t * 82) * 7.5 * env,
        y: Math.cos(t * 98) * 5.2 * env,
        zoomPunch: env * 0.055,
        intensity: env,
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [isRevving])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2
    const ny = (e.clientY / window.innerHeight - 0.5) * 2
    if (dragging && dragStartRef.current) {
      const dx = (e.clientX - dragStartRef.current.x) / window.innerWidth
      const dy = (e.clientY - dragStartRef.current.y) / window.innerHeight
      setTilt({
        ry: Math.max(-14, Math.min(14, dragStartRef.current.ry + dx * 34)),
        rx: Math.max(-8, Math.min(8, dragStartRef.current.rx - dy * 20)),
        px: dx * 48,
        py: dy * 26,
      })
    } else {
      setTilt({
        ry: nx * 4.5,
        rx: -ny * 2.8,
        px: -nx * 18,
        py: -ny * 10,
      })
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rx: tilt.rx,
      ry: tilt.ry,
    }
  }

  const handlePointerUp = () => {
    setDragging(false)
    dragStartRef.current = null
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!configuratorMode) return
    setUserZoom((prev) => Math.max(0.95, Math.min(1.85, prev - e.deltaY * 0.0008)))
  }

  const cam = PRESET_TRANSFORMS[activePreset] ?? PRESET_TRANSFORMS.exterior
  const effectiveScale =
    (configuratorMode ? cam.scale * 1.03 : cam.scale) * userZoom + revFx.zoomPunch

  const totalRx = cam.rx + tilt.rx + (dragging ? 0 : idleFloat.rx)
  const totalRy = cam.ry + tilt.ry + (dragging ? 0 : idleFloat.ry)
  const totalX = cam.x + tilt.px * 0.45 + revFx.x
  const totalY = cam.y + tilt.py * 0.45 + (dragging ? 0 : idleFloat.y) + revFx.y

  const grade = PAINT_GRADE[paint.id] ?? PAINT_GRADE['verde-mantis']
  const lightBrightness = lightsOn ? 1.0 : 0.45
  const showAeroFlow = aeroDeployed || isRevving

  return (
    <div
      className={`fixed inset-0 z-0 h-screen w-screen overflow-hidden bg-[#070709] select-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      style={{ perspective: '1250px' }}
    >
      {/* Overhead Linear Softbox Architectural Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 z-10 h-48 w-[84vw] -translate-x-1/2 blur-3xl transition-all duration-700"
        style={{
          opacity: lightsOn ? 0.5 : 0.14,
          background: `radial-gradient(ellipse at 50% 0%, ${paint.accentHex}55 0%, rgba(255,255,255,0.22) 42%, transparent 74%)`,
        }}
      />

      {/* Interactive 3D-Perspective Real Lamborghini Stage */}
      <div
        className="relative flex h-full w-full items-center justify-center will-change-transform"
        style={{
          transition:
            dragging || isRevving
              ? 'none'
              : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
          transform: `translate3d(${totalX}px, ${totalY}px, 0) rotateX(${totalRx}deg) rotateY(${totalRy}deg) scale(${effectiveScale})`,
          transformOrigin: cam.origin,
        }}
      >
        {/* Authentic Multi-Angle Lamborghini Photograph */}
        <img
          key={activeView.src}
          src={activeView.src}
          alt={activeView.label}
          draggable={false}
          className="h-full w-full object-cover object-center transition-all duration-700"
          style={{
            filter: activeView.isInterior
              ? `contrast(1.08) saturate(1.1) brightness(${lightsOn ? 0.98 : 0.52})`
              : `${grade.filter} brightness(${lightBrightness})`,
          }}
        />

        {/* Masked Ad Personam Metallic Paint Color-Grade Layer (exterior angles only) */}
        {!activeView.isInterior && (
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-700"
            style={{
              background: `radial-gradient(ellipse 68% 54% at 50% 54%, ${paint.hex} 0%, ${paint.hex}aa 48%, transparent 82%)`,
              mixBlendMode: grade.blendMode,
              opacity: grade.tintOpacity,
            }}
          />
        )}

        {/* Animated Diagonal Clearcoat Light Sweep on View / Paint Change */}
        <div
          key={`sweep-${paintSweepKey}`}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="h-full w-[42%] -skew-x-12 opacity-0"
            style={{
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.26) 45%, ${paint.accentHex}55 55%, transparent 100%)`,
              animation: 'studioLightSweep 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          />
        </div>

        {/* Crisp Headlight & Anamorphic Optical Bloom (Exterior Views when LIGHTS ON) */}
        {!activeView.isInterior && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{ opacity: lightsOn ? 1 : 0 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 18% 9% at 34% 62%, rgba(235,248,255,0.45) 0%, rgba(160,215,255,0.14) 42%, transparent 72%), radial-gradient(ellipse 20% 10% at 62% 60%, rgba(235,248,255,0.48) 0%, rgba(160,215,255,0.16) 44%, transparent 74%)',
              }}
            />
          </div>
        )}

        {/* Active Aerodynamics Wind-Tunnel Streamlines (during Aero Focus or Engine Rev) */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ opacity: showAeroFlow ? 0.85 : 0 }}
        >
          <svg
            viewBox="0 0 1200 700"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M -60 ${310 + i * 38} C 320 ${275 + i * 28}, 640 ${210 + i * 26}, 1260 ${265 + i * 32}`}
                fill="none"
                stroke={isRevving ? '#FF6A00' : paint.accentHex}
                strokeWidth={i === 1 ? '2.2' : '1.4'}
                strokeDasharray="120 80"
                opacity={0.7 - i * 0.12}
                style={{
                  animation: `aeroFlow ${1.1 + i * 0.18}s linear infinite`,
                }}
              />
            ))}
          </svg>
        </div>

        {/* Engine Rev Fiery Exhaust Afterburner & Heat Shimmer */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-100"
          style={{
            opacity: revFx.intensity,
            background:
              'radial-gradient(ellipse 52% 28% at 50% 74%, rgba(255,95,0,0.62) 0%, rgba(255,35,0,0.28) 44%, transparent 74%), radial-gradient(circle at 44% 66%, rgba(255,190,80,0.55) 0%, transparent 18%), radial-gradient(circle at 56% 66%, rgba(255,190,80,0.55) 0%, transparent 18%)',
          }}
        />
      </div>

      {/* Deep Luxury Obsidian Darkroom Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 76% 68% at 50% 48%, rgba(7,7,9,0.03) 0%, rgba(7,7,9,0.44) 68%, rgba(7,7,9,0.92) 100%)',
        }}
      />

      {/* Top & Bottom Studio Gradient Scrims for Crisp HUD Legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-36 bg-gradient-to-b from-[#070709]/90 via-[#070709]/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-52 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-transparent" />

      {/* Live Angle / View Status Pill */}
      {(doorsOpen || activePreset !== 'exterior') && (
        <div className="pointer-events-none absolute top-24 right-6 z-20 hidden md:block">
          <div className="glass-hud hex-clip-sm flex items-center gap-2.5 px-4 py-2">
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: paint.accentHex }}
            />
            <span className="font-tech text-[11px] font-semibold tracking-[0.26em] text-zinc-200">
              {activeView.label}
            </span>
          </div>
        </div>
      )}

      {/* Accent Floor Horizon Laser Reflection */}
      <div
        className="pointer-events-none absolute right-0 bottom-24 left-0 z-10 mx-auto h-[1.5px] w-[74vw] transition-all duration-500"
        style={{
          opacity: isRevving ? 1 : 0.65,
          background: `linear-gradient(90deg, transparent 0%, ${
            isRevving ? '#FF5500' : paint.accentHex
          } 50%, transparent 100%)`,
          boxShadow: `0 0 ${isRevving ? 36 : 22}px ${
            isRevving ? '#FF5500' : paint.accentHex
          }`,
        }}
      />
    </div>
  )
}
