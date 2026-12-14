import { Box, Camera, DoorOpen, Flame, Image as ImageIcon, Lightbulb, LightbulbOff } from 'lucide-react'
import {
  CAMERA_PRESETS,
  DOCK_CAMERA_IDS,
  PAINT_OPTIONS,
  type CameraPresetId,
  type PaintOption,
} from '../../data/config'

export type StudioViewMode = 'real' | '3d'

interface ConfiguratorDockProps {
  studioMode: StudioViewMode
  onToggleStudioMode: (mode: StudioViewMode) => void
  selectedPaint: PaintOption
  onSelectPaint: (paint: PaintOption) => void
  activePreset: CameraPresetId
  onSelectPreset: (preset: CameraPresetId) => void
  lightsOn: boolean
  onToggleLights: () => void
  doorsOpen: boolean
  onToggleDoors: () => void
  isRevving: boolean
  onTriggerRev: () => void
}

export function ConfiguratorDock({
  studioMode,
  onToggleStudioMode,
  selectedPaint,
  onSelectPaint,
  activePreset,
  onSelectPreset,
  lightsOn,
  onToggleLights,
  doorsOpen,
  onToggleDoors,
  isRevving,
  onTriggerRev,
}: ConfiguratorDockProps) {
  return (
    <aside
      aria-label="Live Vehicle Configurator"
      className="pointer-events-auto fixed right-3 bottom-3 left-3 z-30 mx-auto max-w-5xl sm:right-6 sm:bottom-5 sm:left-6"
    >
      <div className="glass-hud carbon-weave hex-clip relative px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="luxury-gold-line pointer-events-none absolute inset-x-12 top-0 h-[1px]" />
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Paint Swatches */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <span className="font-tech text-[10px] font-semibold tracking-[0.3em] text-zinc-400">
                METALLIC PAINT
              </span>
              <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-white">
                {selectedPaint.name.toUpperCase()}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {PAINT_OPTIONS.map((paint) => {
                const isSelected = paint.id === selectedPaint.id
                return (
                  <button
                    key={paint.id}
                    type="button"
                    onClick={() => onSelectPaint(paint)}
                    title={`${paint.name} — ${paint.finish}`}
                    aria-label={`Select ${paint.name}`}
                    className={`group relative flex h-8 w-8 items-center justify-center transition-transform duration-200 ${
                      isSelected ? 'scale-110' : 'hover:scale-105'
                    }`}
                  >
                    <span
                      className="hex-badge block h-7 w-7 transition-all"
                      style={{
                        backgroundColor: paint.hex,
                        boxShadow: isSelected
                          ? `0 0 16px ${paint.hex}99`
                          : 'inset 0 0 0 1px rgba(255,255,255,0.28)',
                      }}
                    />
                    {isSelected && (
                      <span
                        className="pointer-events-none absolute -inset-1 rounded-full border"
                        style={{ borderColor: selectedPaint.accentHex }}
                      />
                    )}
                  </button>
                )
              })}
              <span className="hidden pl-2 font-tech text-[11px] tracking-[0.18em] text-zinc-500 xl:inline">
                {selectedPaint.code}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden h-10 w-px bg-white/10 lg:block" />

          {/* Camera Presets */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5 font-tech text-[10px] font-semibold tracking-[0.3em] text-zinc-400">
              <Camera className="h-3 w-3" />
              <span>CAMERA ANGLES</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
              {DOCK_CAMERA_IDS.map((id) => {
                const preset = CAMERA_PRESETS[id]
                const active = activePreset === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectPreset(id)}
                    className={`hex-clip-sm px-2.5 py-1.5 font-tech text-[11px] font-semibold tracking-[0.18em] transition-all ${
                      active
                        ? 'bg-white text-black'
                        : 'border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-white'
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: selectedPaint.accentHex,
                            boxShadow: `0 0 14px ${selectedPaint.accentHex}55`,
                          }
                        : undefined
                    }
                  >
                    {preset.shortLabel}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden h-10 w-px bg-white/10 lg:block" />

          {/* Live Actions: Studio Mode, Lights, Doors, Engine Rev */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Real 3D Model vs Real Photo Gallery Switcher */}
            <div className="hex-clip-sm flex border border-white/15 bg-black/50 p-0.5">
              <button
                type="button"
                onClick={() => onToggleStudioMode('3d')}
                className={`flex items-center gap-1 px-2.5 py-1.5 font-tech text-[10px] font-bold tracking-[0.18em] transition-all ${
                  studioMode === '3d' ? 'text-black' : 'text-zinc-400 hover:text-white'
                }`}
                style={
                  studioMode === '3d'
                    ? { backgroundColor: selectedPaint.accentHex }
                    : undefined
                }
              >
                <Box className="h-3 w-3" />
                <span>3D REAL</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleStudioMode('real')}
                className={`flex items-center gap-1 px-2.5 py-1.5 font-tech text-[10px] font-bold tracking-[0.18em] transition-all ${
                  studioMode === 'real' ? 'text-black' : 'text-zinc-400 hover:text-white'
                }`}
                style={
                  studioMode === 'real'
                    ? { backgroundColor: selectedPaint.accentHex }
                    : undefined
                }
              >
                <ImageIcon className="h-3 w-3" />
                <span>PHOTO</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleLights}
              className={`hex-clip-sm flex items-center gap-1.5 border px-3 py-2 font-tech text-[11px] font-semibold tracking-[0.18em] transition-all ${
                lightsOn
                  ? 'border-white/30 bg-white/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
              }`}
            >
              {lightsOn ? (
                <Lightbulb className="h-3.5 w-3.5 text-[#FFD700]" />
              ) : (
                <LightbulbOff className="h-3.5 w-3.5" />
              )}
              <span>LIGHTS {lightsOn ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleDoors}
              className={`hex-clip-sm flex items-center gap-1.5 border px-3 py-2 font-tech text-[11px] font-semibold tracking-[0.18em] transition-all ${
                doorsOpen
                  ? 'border-white/30 bg-white/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
              }`}
            >
              <DoorOpen className="h-3.5 w-3.5" />
              <span>DOORS</span>
            </button>

            <button
              type="button"
              onClick={onTriggerRev}
              disabled={isRevving}
              className={`hex-clip-sm relative flex items-center gap-1.5 overflow-hidden px-3.5 py-2 font-display text-[11px] font-bold tracking-[0.2em] transition-all ${
                isRevving
                  ? 'bg-[#FF4500] text-white shadow-[0_0_25px_rgba(255,69,0,0.75)]'
                  : 'border border-[#FF5500]/60 bg-[#FF5500]/15 text-[#FF7A33] hover:bg-[#FF5500] hover:text-black'
              }`}
            >
              <Flame className={`h-3.5 w-3.5 ${isRevving ? 'animate-bounce' : ''}`} />
              <span>{isRevving ? '9,500 RPM' : 'ENGINE REV'}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
