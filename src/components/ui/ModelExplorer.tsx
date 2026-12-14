import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Expand,
  Gauge,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'
import {
  LAMBORGHINI_MODELS,
  MODEL_CATEGORIES,
  type LamborghiniModel,
  type ModelCategory,
} from '../../data/models'

interface ModelExplorerProps {
  activeModel: LamborghiniModel
  accentHex: string
  searchInputRef?: React.RefObject<HTMLInputElement | null>
  onSelectModel: (model: LamborghiniModel) => void
  onReserveModel: (model: LamborghiniModel) => void
}

export function ModelExplorer({
  activeModel,
  accentHex,
  searchInputRef,
  onSelectModel,
  onReserveModel,
}: ModelExplorerProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ModelCategory>('All')
  const [lightboxModel, setLightboxModel] = useState<LamborghiniModel | null>(null)

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase()
    return LAMBORGHINI_MODELS.filter((model) => {
      const matchesCat = category === 'All' || model.category === category
      if (!matchesCat) return false
      if (!q) return true
      const haystack = [
        model.name,
        model.subtitle,
        model.category,
        model.engine,
        model.drivetrain,
        model.year,
        model.description,
        ...model.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query, category])

  return (
    <section
      id="fleet"
      className="pointer-events-none relative z-10 px-4 py-24 sm:px-8"
    >
      <div className="pointer-events-auto mx-auto max-w-7xl">
        {/* Section Header + Search Controls */}
        <div className="glass-hud hex-clip p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/lamborghini-logo.png"
                  alt="Automobili Lamborghini Crest"
                  className="h-9 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,215,0,0.35)]"
                />
                <div>
                  <p
                    className="font-tech text-[11px] font-semibold tracking-[0.36em]"
                    style={{ color: accentHex }}
                  >
                    COMPLETE SANT&apos;AGATA COLLECTION • {LAMBORGHINI_MODELS.length} ICONS
                  </p>
                  <h2 className="mt-0.5 font-display text-2xl font-bold tracking-[0.12em] text-white sm:text-4xl">
                    SEARCH ANY LAMBORGHINI
                  </h2>
                </div>
              </div>
              <p className="mt-3 max-w-2xl font-sans text-sm text-zinc-300">
                Explore real photographs and engineering telemetry across flagship V12s, V10/V8 supercars, the Super SUV, ultra-rare Few-Offs, and classic Sant&apos;Agata legends. Select any model to sync the showroom telemetry &amp; reservation spec.
              </p>
            </div>

            {/* Live Search Input */}
            <div className="w-full lg:max-w-md">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Revuelto, Urus, Aventador, V12, SUV, Miura..."
                  aria-label="Search Lamborghini models"
                  className="hex-clip-sm w-full border border-white/15 bg-black/75 py-3 pr-10 pl-10 font-sans text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-white/45"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 text-zinc-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex flex-wrap gap-2">
              {MODEL_CATEGORIES.map((cat) => {
                const isSelected = category === cat
                const count =
                  cat === 'All'
                    ? LAMBORGHINI_MODELS.length
                    : LAMBORGHINI_MODELS.filter((m) => m.category === cat).length
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`hex-clip-sm px-3.5 py-1.5 font-tech text-xs font-semibold tracking-[0.2em] transition-all ${
                      isSelected
                        ? 'text-black'
                        : 'border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/35 hover:text-white'
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: accentHex,
                            boxShadow: `0 0 18px ${accentHex}55`,
                          }
                        : undefined
                    }
                  >
                    {cat.toUpperCase()} ({count})
                  </button>
                )
              })}
            </div>

            <span className="font-tech text-xs tracking-[0.26em] text-zinc-400">
              SHOWING {filteredModels.length} OF {LAMBORGHINI_MODELS.length} MODELS
            </span>
          </div>
        </div>

        {/* Results Grid */}
        {filteredModels.length === 0 ? (
          <div className="glass-hud hex-clip mt-6 p-12 text-center">
            <p className="font-display text-lg tracking-[0.16em] text-white">
              NO MODELS MATCH &ldquo;{query.toUpperCase()}&rdquo;
            </p>
            <p className="mt-2 font-sans text-sm text-zinc-400">
              Try searching for V12, V10, SUV, Hybrid, Aventador, Huracán, Countach, Urus, or Miura.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('All')
              }}
              className="hex-clip-sm mt-5 px-5 py-2.5 font-display text-[11px] font-bold tracking-[0.22em] text-black"
              style={{ backgroundColor: accentHex }}
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredModels.map((model) => {
              const isActive = model.id === activeModel.id
              return (
                <article
                  key={model.id}
                  className={`glass-hud hex-clip group relative flex flex-col overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'ring-1 ring-white/40'
                      : 'hover:border-white/30'
                  }`}
                >
                  {/* Real Lamborghini Photograph */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d10]">
                    <img
                      src={model.image}
                      alt={`Lamborghini ${model.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-black/20 to-transparent" />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="border border-[#D4AF37]/35 bg-black/80 px-2.5 py-1 font-tech text-[10px] font-semibold tracking-[0.24em] text-[#F2DC9B] backdrop-blur-md">
                        {model.category.toUpperCase()}
                      </span>
                      <span className="border border-white/15 bg-black/75 px-2 py-1 font-tech text-[10px] font-semibold tracking-[0.22em] text-zinc-300 backdrop-blur-md">
                        3D LIVE
                      </span>
                      {isActive && (
                        <span
                          className="flex items-center gap-1 px-2.5 py-1 font-tech text-[10px] font-bold tracking-[0.22em] text-black"
                          style={{ backgroundColor: accentHex }}
                        >
                          <Check className="h-3 w-3" />
                          ACTIVE
                        </span>
                      )}
                    </div>

                    {/* Fullscreen photo button */}
                    <button
                      type="button"
                      onClick={() => setLightboxModel(model)}
                      aria-label={`Inspect ${model.name} photo and dossier`}
                      className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/70 text-zinc-200 backdrop-blur-md transition-colors hover:border-white/50 hover:text-white"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </button>

                    {/* Year & Engine overlay */}
                    <div className="absolute right-3 bottom-2.5 left-3 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block font-tech text-[10px] font-semibold tracking-[0.28em] text-zinc-300">
                          {model.year}
                        </span>
                        <h3 className="truncate font-display text-base font-bold tracking-[0.08em] text-white sm:text-lg">
                          {model.name.toUpperCase()}
                        </h3>
                      </div>
                      <span
                        className="shrink-0 whitespace-nowrap font-display text-sm font-bold tracking-wider"
                        style={{ color: accentHex }}
                      >
                        {model.powerCv} CV
                      </span>
                    </div>
                  </div>

                  {/* Specs & Actions */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="font-tech text-[11px] font-semibold tracking-[0.22em] text-zinc-400">
                        {model.engine} • {model.drivetrain}
                      </p>

                      <div className="mt-3 grid grid-cols-3 gap-2 border-y border-white/10 py-2.5 text-center">
                        <div>
                          <span className="block font-tech text-[9px] tracking-[0.24em] text-zinc-500">
                            0–100 KM/H
                          </span>
                          <span className="font-display text-xs font-bold text-white">
                            {model.zeroToHundred.toFixed(1)}s
                          </span>
                        </div>
                        <div className="border-x border-white/10">
                          <span className="block font-tech text-[9px] tracking-[0.24em] text-zinc-500">
                            TOP SPEED
                          </span>
                          <span className="font-display text-xs font-bold text-white">
                            {model.topSpeed} km/h
                          </span>
                        </div>
                        <div>
                          <span className="block font-tech text-[9px] tracking-[0.24em] text-zinc-500">
                            REDLINE
                          </span>
                          <span className="font-display text-xs font-bold text-white">
                            {model.redline.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectModel(model)}
                        className={`hex-clip-sm flex-1 py-2 font-display text-[10px] font-bold tracking-[0.2em] transition-all ${
                          isActive
                            ? 'text-black'
                            : 'border border-white/20 bg-white/[0.06] text-white hover:border-white/45 hover:bg-white/15'
                        }`}
                        style={
                          isActive
                            ? {
                                backgroundColor: accentHex,
                                boxShadow: `0 0 18px ${accentHex}44`,
                              }
                            : undefined
                        }
                      >
                        {isActive ? 'ACTIVE IN STUDIO' : 'LOAD IN STUDIO'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setLightboxModel(model)}
                        className="hex-clip-sm border border-white/15 bg-black/50 px-3 py-2 font-tech text-[11px] font-semibold tracking-[0.18em] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                      >
                        DETAILS
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* Full-Resolution Photo & Dossier Lightbox */}
      {lightboxModel && (
        <div
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Lamborghini ${lightboxModel.name} Dossier`}
        >
          <div className="glass-hud hex-clip relative max-h-[92vh] w-full max-w-4xl overflow-y-auto">
            <button
              type="button"
              onClick={() => setLightboxModel(null)}
              aria-label="Close model details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/75 text-white transition-colors hover:border-white/50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <img
                src={lightboxModel.image}
                alt={`Lamborghini ${lightboxModel.name}`}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-transparent to-black/30" />
              <div className="absolute bottom-4 left-6 flex items-center gap-3">
                <img
                  src="/images/lamborghini-logo.png"
                  alt="Lamborghini Crest"
                  className="h-10 w-auto object-contain"
                />
                <div>
                  <span
                    className="block font-tech text-xs font-semibold tracking-[0.34em]"
                    style={{ color: accentHex }}
                  >
                    {lightboxModel.category.toUpperCase()} • {lightboxModel.year}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-[0.12em] text-white sm:text-3xl">
                    LAMBORGHINI {lightboxModel.name.toUpperCase()}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-tech text-xs font-semibold tracking-[0.28em] text-zinc-400">
                  {lightboxModel.subtitle} — &ldquo;{lightboxModel.tagline}&rdquo;
                </span>
                <span className="font-display text-sm font-semibold tracking-[0.14em] text-white">
                  {lightboxModel.priceEstimate}
                </span>
              </div>

              <p className="mt-3 font-sans text-sm leading-relaxed text-zinc-300">
                {lightboxModel.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="border border-white/10 bg-black/50 p-3">
                  <span className="flex items-center gap-1 font-tech text-[10px] tracking-[0.26em] text-zinc-400">
                    <Zap className="h-3 w-3" style={{ color: accentHex }} />
                    POWER
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-white">
                    {lightboxModel.powerCv} CV
                  </span>
                </div>
                <div className="border border-white/10 bg-black/50 p-3">
                  <span className="flex items-center gap-1 font-tech text-[10px] tracking-[0.26em] text-zinc-400">
                    <Gauge className="h-3 w-3" style={{ color: accentHex }} />
                    0–100 KM/H
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-white">
                    {lightboxModel.zeroToHundred.toFixed(1)}s
                  </span>
                </div>
                <div className="border border-white/10 bg-black/50 p-3">
                  <span className="block font-tech text-[10px] tracking-[0.26em] text-zinc-400">
                    TOP SPEED
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-white">
                    {lightboxModel.topSpeed} km/h
                  </span>
                </div>
                <div className="border border-white/10 bg-black/50 p-3">
                  <span className="block font-tech text-[10px] tracking-[0.26em] text-zinc-400">
                    DRY WEIGHT
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-white">
                    {lightboxModel.weightKg.toLocaleString()} kg
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onSelectModel(lightboxModel)
                    setLightboxModel(null)
                  }}
                  className="hex-clip-sm flex items-center gap-2 px-6 py-3 font-display text-[11px] font-bold tracking-[0.22em] text-black transition-all hover:brightness-110"
                  style={{ backgroundColor: accentHex }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>LOAD IN 3D SHOWROOM</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = lightboxModel
                    setLightboxModel(null)
                    onReserveModel(target)
                  }}
                  className="hex-clip-sm flex items-center gap-2 border border-white/25 bg-white/5 px-6 py-3 font-display text-[11px] font-semibold tracking-[0.22em] text-white transition-all hover:border-white/50 hover:bg-white/15"
                >
                  <span>RESERVE THIS MODEL</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
