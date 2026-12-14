import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, Search, Sliders, Sparkles } from 'lucide-react'
import {
  PAINT_OPTIONS,
  type AeroChapter,
  type CameraPresetId,
  type PaintOption,
} from './data/config'
import { LAMBORGHINI_MODELS, type LamborghiniModel } from './data/models'
import { playV12RevSound } from './utils/engineSound'
import { ShowroomScene } from './components/scene/ShowroomScene'
import { RealLamborghiniStudio } from './components/scene/RealLamborghiniStudio'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { Navbar } from './components/ui/Navbar'
import { ConfiguratorDock, type StudioViewMode } from './components/ui/ConfiguratorDock'
import { ModelExplorer } from './components/ui/ModelExplorer'
import { PerformanceHUD } from './components/ui/PerformanceHUD'
import { AeroCraftsmanship } from './components/ui/AeroCraftsmanship'
import { HeritageSection } from './components/ui/HeritageSection'
import { ReserveModal } from './components/ui/ReserveModal'

export function App() {
  const [sceneReady, setSceneReady] = useState(false)
  const [studioMode, setStudioMode] = useState<StudioViewMode>('3d')
  const [activeModel, setActiveModel] = useState<LamborghiniModel>(LAMBORGHINI_MODELS[0])
  const [selectedPaint, setSelectedPaint] = useState<PaintOption>(PAINT_OPTIONS[0])
  const [activePreset, setActivePreset] = useState<CameraPresetId>('exterior')
  const [presetTrigger, setPresetTrigger] = useState(0)
  const [lightsOn, setLightsOn] = useState(true)
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [aeroDeployed, setAeroDeployed] = useState(false)
  const [isRevving, setIsRevving] = useState(false)
  const [configuratorMode, setConfiguratorMode] = useState(false)
  const [activeAeroChapter, setActiveAeroChapter] = useState<string | null>(null)
  const [reserveOpen, setReserveOpen] = useState(false)

  const revTimeoutRef = useRef<number | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  const handleSceneReady = useCallback(() => {
    setSceneReady(true)
  }, [])

  const selectCameraPreset = useCallback((preset: CameraPresetId) => {
    setActivePreset(preset)
    setPresetTrigger((n) => n + 1)
    if (preset !== 'scissor-doors') {
      setDoorsOpen(false)
    }
  }, [])

  const handleSelectModel = useCallback(
    (model: LamborghiniModel) => {
      setActiveModel(model)
      const matchingPaint = PAINT_OPTIONS.find((p) => p.id === model.defaultPaintId)
      if (matchingPaint) {
        setSelectedPaint(matchingPaint)
      }
      selectCameraPreset('exterior')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [selectCameraPreset],
  )

  const handleReserveModel = useCallback(
    (model: LamborghiniModel) => {
      handleSelectModel(model)
      setReserveOpen(true)
    },
    [handleSelectModel],
  )

  const handleTriggerRev = useCallback(() => {
    if (isRevving) return
    setIsRevving(true)
    playV12RevSound()

    if (revTimeoutRef.current) {
      window.clearTimeout(revTimeoutRef.current)
    }
    revTimeoutRef.current = window.setTimeout(() => {
      setIsRevving(false)
    }, 2350)
  }, [isRevving])

  useEffect(() => {
    return () => {
      if (revTimeoutRef.current) {
        window.clearTimeout(revTimeoutRef.current)
      }
    }
  }, [])

  const handleLaunchConfigurator = useCallback(() => {
    setConfiguratorMode(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    selectCameraPreset('exterior')
  }, [selectCameraPreset])

  const handleOpenSearch = useCallback(() => {
    setConfiguratorMode(false)
    window.setTimeout(() => {
      const el = document.getElementById('fleet')
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.setTimeout(() => {
        searchInputRef.current?.focus({ preventScroll: true })
      }, 450)
    }, 60)
  }, [])

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (sectionId === 'configurator') {
        handleLaunchConfigurator()
        return
      }
      setConfiguratorMode(false)
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setDoorsOpen(false)
        setAeroDeployed(false)
        selectCameraPreset('exterior')
        return
      }
      window.setTimeout(() => {
        const el = document.getElementById(sectionId)
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    },
    [handleLaunchConfigurator, selectCameraPreset],
  )

  const handleFocusSpecs = useCallback(() => {
    if (configuratorMode) return
    setDoorsOpen(false)
    setAeroDeployed(false)
    selectCameraPreset('specs')
  }, [configuratorMode, selectCameraPreset])

  const handleActivateAeroChapter = useCallback(
    (chapterId: AeroChapter['id']) => {
      if (configuratorMode) return
      setActiveAeroChapter(chapterId)
      selectCameraPreset(chapterId)
      setAeroDeployed(chapterId === 'aero-vents')
      setDoorsOpen(chapterId === 'scissor-doors')
    },
    [configuratorMode, selectCameraPreset],
  )

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white">
      {/* Sleek Percentage Preloader with Real Lamborghini Shield */}
      <LoadingScreen sceneReady={sceneReady} accentHex={selectedPaint.accentHex} />

      {/* Full-Viewport Interactive Studio (Real Lamborghini Default + 3D Orbit Mode) */}
      {studioMode === 'real' ? (
        <RealLamborghiniStudio
          activeModel={activeModel}
          paint={selectedPaint}
          activePreset={activePreset}
          lightsOn={lightsOn}
          doorsOpen={doorsOpen}
          aeroDeployed={aeroDeployed}
          isRevving={isRevving}
          configuratorMode={configuratorMode}
          onSceneReady={handleSceneReady}
        />
      ) : (
        <ShowroomScene
          model3dKey={activeModel.model3dKey}
          paint={selectedPaint}
          activePreset={activePreset}
          presetTrigger={presetTrigger}
          lightsOn={lightsOn}
          doorsOpen={doorsOpen}
          aeroDeployed={aeroDeployed}
          isRevving={isRevving}
          configuratorMode={configuratorMode}
          onSceneReady={handleSceneReady}
        />
      )}

      {/* Minimal Top Navigation Bar */}
      <Navbar
        accentHex={selectedPaint.accentHex}
        activeModelName={activeModel.name}
        activeModelEngine={activeModel.engine}
        configuratorMode={configuratorMode}
        onToggleConfiguratorMode={() => setConfiguratorMode((v) => !v)}
        onOpenReserve={() => setReserveOpen(true)}
        onOpenSearch={handleOpenSearch}
        onNavigate={handleNavigate}
      />

      {/* Subtle Live Rev Telemetry Pill */}
      {isRevving && (
        <div className="pointer-events-none fixed bottom-36 left-1/2 z-30 -translate-x-1/2 sm:bottom-32">
          <div className="glass-hud hex-clip-sm flex items-center gap-3 border-[#FF5500]/60 px-5 py-2">
            <span className="h-2 w-2 rounded-full bg-[#FF4500] animate-ping" />
            <span className="font-display text-xs font-bold tracking-[0.28em] text-[#FF7A33]">
              {activeModel.name.toUpperCase()} CORSA REV • {activeModel.redline.toLocaleString()} RPM
            </span>
          </div>
        </div>
      )}

      {/* Unobstructed 3D Mode Status Hint */}
      {configuratorMode && (
        <div className="pointer-events-none fixed top-24 left-4 z-20 hidden sm:left-8 md:block">
          <div className="glass-hud hex-clip-sm flex items-center gap-3 px-4 py-2.5">
            <img
              src={activeModel.image}
              alt={activeModel.name}
              className="h-10 w-16 object-cover border border-white/15"
            />
            <div>
              <p className="font-tech text-[10px] font-semibold tracking-[0.34em] text-zinc-400">
                {studioMode === 'real'
                  ? 'REAL LAMBORGHINI STUDIO • DRAG TO TILT • SCROLL TO ZOOM'
                  : 'INTERACTIVE 3D STUDIO • DRAG TO ORBIT • SCROLL TO ZOOM'}
              </p>
              <p className="mt-0.5 font-display text-xs font-semibold tracking-[0.18em] text-white">
                {activeModel.name.toUpperCase()} — {selectedPaint.name.toUpperCase()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Scroll Flow (Hidden when LAUNCH CONFIGURATOR is active) */}
      {!configuratorMode && (
        <main className="pointer-events-none relative z-10">
          {/* 1. HERO OVERLAY */}
          <section
            id="hero"
            className="relative flex min-h-screen flex-col justify-between px-4 pt-28 pb-44 sm:px-8 sm:pt-32 sm:pb-40"
          >
            <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-start">
              <div className="pointer-events-auto max-w-2xl">
                <div className="inline-flex items-center gap-2.5 border border-[#D4AF37]/30 bg-black/60 px-3.5 py-1.5 backdrop-blur-md">
                  <Sparkles
                    className="h-3.5 w-3.5 text-[#D4AF37]"
                  />
                  <span className="font-tech text-[11px] font-semibold tracking-[0.36em] text-zinc-200">
                    ATELIER SANT&apos;AGATA • {activeModel.name.toUpperCase()}
                  </span>
                </div>

                <h1 className="mt-5 font-display text-4xl leading-[1.04] font-extrabold tracking-[0.12em] text-white drop-shadow-[0_14px_40px_rgba(0,0,0,0.9)] sm:text-6xl lg:text-[4.25rem]">
                  EXPECT THE
                  <span
                    className="block"
                    style={{
                      color: selectedPaint.accentHex,
                      textShadow: `0 0 42px ${selectedPaint.accentHex}44`,
                    }}
                  >
                    UNEXPECTED
                  </span>
                </h1>

                <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-zinc-300/90 drop-shadow sm:text-[15px]">
                  {activeModel.description}
                </p>

                {/* Signature Luxury Spec Strip */}
                <div className="mt-5 inline-flex flex-wrap items-center gap-5 border-y border-white/10 bg-black/40 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <span className="block font-tech text-[9px] tracking-[0.3em] text-zinc-400">
                      OUTPUT
                    </span>
                    <span className="font-display text-sm font-bold tracking-wider text-white">
                      {activeModel.powerCv.toLocaleString()}{' '}
                      <span className="text-[11px] text-[#D4AF37]">CV</span>
                    </span>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <span className="block font-tech text-[9px] tracking-[0.3em] text-zinc-400">
                      0–100 KM/H
                    </span>
                    <span className="font-display text-sm font-bold tracking-wider text-white">
                      {activeModel.zeroToHundred.toFixed(1)}
                      <span className="text-[11px] text-[#D4AF37]">s</span>
                    </span>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <span className="block font-tech text-[9px] tracking-[0.3em] text-zinc-400">
                      TOP SPEED
                    </span>
                    <span className="font-display text-sm font-bold tracking-wider text-white">
                      {activeModel.topSpeed >= 350 ? '>' : ''}
                      {activeModel.topSpeed}{' '}
                      <span className="text-[11px] text-[#D4AF37]">KM/H</span>
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleLaunchConfigurator}
                    className="hex-clip flex items-center gap-2.5 px-6 py-3.5 font-display text-xs font-bold tracking-[0.22em] text-black transition-all hover:scale-[1.02] hover:brightness-110"
                    style={{
                      backgroundColor: selectedPaint.accentHex,
                      boxShadow: `0 0 30px ${selectedPaint.accentHex}55`,
                    }}
                  >
                    <Sliders className="h-4 w-4" />
                    <span>LAUNCH CONFIGURATOR</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenSearch}
                    className="glass-hud hex-clip flex items-center gap-2 px-6 py-3.5 font-display text-xs font-semibold tracking-[0.22em] text-white transition-all hover:border-white/40 hover:bg-white/10"
                  >
                    <Search className="h-4 w-4" style={{ color: selectedPaint.accentHex }} />
                    <span>SEARCH ALL {LAMBORGHINI_MODELS.length} MODELS</span>
                  </button>
                </div>
              </div>

              {/* Active Model Real Photo Preview Card */}
              <div className="pointer-events-auto hidden w-72 shrink-0 xl:block">
                <div className="glass-hud hex-clip overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={activeModel.image}
                      alt={`Lamborghini ${activeModel.name}`}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span
                      className="absolute top-2.5 left-2.5 px-2 py-0.5 font-tech text-[10px] font-bold tracking-[0.24em] text-black"
                      style={{ backgroundColor: selectedPaint.accentHex }}
                    >
                      REAL PHOTO
                    </span>
                    <div className="absolute right-3 bottom-2 left-3 flex items-baseline justify-between">
                      <span className="font-display text-xs font-bold tracking-[0.14em] text-white">
                        {activeModel.name.toUpperCase()}
                      </span>
                      <span
                        className="font-display text-xs font-bold"
                        style={{ color: selectedPaint.accentHex }}
                      >
                        {activeModel.powerCv} CV
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5">
                    <p className="font-tech text-[10px] tracking-[0.26em] text-zinc-400">
                      {activeModel.engine} • 0–100 IN {activeModel.zeroToHundred.toFixed(1)}S
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenSearch}
                      className="hex-clip-sm mt-2.5 w-full border border-white/15 bg-white/5 py-1.5 font-tech text-[11px] font-semibold tracking-[0.22em] text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                    >
                      SWITCH LAMBORGHINI MODEL →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Scroll Indicator */}
            <div className="mx-auto hidden w-full max-w-7xl justify-end md:flex">
              <div className="glass-hud hex-clip-sm pointer-events-auto flex items-center gap-2.5 px-4 py-2">
                <span className="font-tech text-[10px] font-semibold tracking-[0.34em] text-zinc-400">
                  SCROLL TO SEARCH FLEET &amp; TELEMETRY
                </span>
                <ArrowDown
                  className="h-3.5 w-3.5 animate-bounce"
                  style={{ color: selectedPaint.accentHex }}
                />
              </div>
            </div>
          </section>

          {/* 2. SEARCHABLE MULTI-MODEL LAMBORGHINI FLEET (Real Photos) */}
          <ModelExplorer
            activeModel={activeModel}
            accentHex={selectedPaint.accentHex}
            searchInputRef={searchInputRef}
            onSelectModel={handleSelectModel}
            onReserveModel={handleReserveModel}
          />

          {/* 3. PERFORMANCE SPECS HUD (Synced to Active Model) */}
          <PerformanceHUD
            activeModel={activeModel}
            accentHex={selectedPaint.accentHex}
            onFocusSpecs={handleFocusSpecs}
          />

          {/* 4. AERODYNAMICS & CRAFTSMANSHIP (Scroll-Triggered Camera Zooms) */}
          <AeroCraftsmanship
            accentHex={selectedPaint.accentHex}
            activeChapterId={activeAeroChapter}
            onActivateChapter={handleActivateAeroChapter}
          />

          {/* 5. HERITAGE & PRIVATE SHOWROOM CTA */}
          <HeritageSection
            accentHex={selectedPaint.accentHex}
            onOpenReserve={() => setReserveOpen(true)}
            onLaunchConfigurator={handleLaunchConfigurator}
          />
        </main>
      )}

      {/* Floating Minimal Live Configurator Panel */}
      <ConfiguratorDock
        studioMode={studioMode}
        onToggleStudioMode={setStudioMode}
        selectedPaint={selectedPaint}
        onSelectPaint={setSelectedPaint}
        activePreset={activePreset}
        onSelectPreset={selectCameraPreset}
        lightsOn={lightsOn}
        onToggleLights={() => setLightsOn((v) => !v)}
        doorsOpen={doorsOpen}
        onToggleDoors={() => setDoorsOpen((v) => !v)}
        isRevving={isRevving}
        onTriggerRev={handleTriggerRev}
      />

      {/* Reserve / Test Drive Private Showroom Modal */}
      <ReserveModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        selectedPaint={selectedPaint}
        activeModel={activeModel}
      />
    </div>
  )
}

export default App
