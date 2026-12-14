import { useEffect, useRef } from 'react'
import { ChevronRight, Crosshair } from 'lucide-react'
import { AERO_CHAPTERS, type AeroChapter } from '../../data/config'

interface AeroCraftsmanshipProps {
  accentHex: string
  activeChapterId: string | null
  onActivateChapter: (chapterId: AeroChapter['id']) => void
}

function ChapterCard({
  chapter,
  accentHex,
  isActive,
  alignRight,
  onActivate,
}: {
  chapter: AeroChapter
  accentHex: string
  isActive: boolean
  alignRight: boolean
  onActivate: (id: AeroChapter['id']) => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onActivate(chapter.id)
          }
        })
      },
      { threshold: 0.55 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [chapter.id, onActivate])

  return (
    <div
      ref={ref}
      className={`flex min-h-[85vh] items-center py-20 ${
        alignRight ? 'justify-end' : 'justify-start'
      }`}
    >
      <article
        className={`glass-hud hex-clip pointer-events-auto relative w-full max-w-md p-6 transition-all duration-500 sm:p-7 ${
          isActive ? 'border-white/30 shadow-[0_0_40px_rgba(0,0,0,0.75)]' : 'opacity-80'
        }`}
      >
        <div
          className="absolute top-0 left-0 h-1 w-24 transition-all duration-500"
          style={{
            backgroundColor: accentHex,
            width: isActive ? '100%' : '4rem',
          }}
        />

        <div className="flex items-center justify-between">
          <span
            className="font-tech text-xs font-bold tracking-[0.34em]"
            style={{ color: accentHex }}
          >
            {chapter.index} // {chapter.eyebrow}
          </span>
          {isActive && (
            <span className="flex items-center gap-1 font-tech text-[10px] tracking-[0.25em] text-zinc-300">
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: accentHex }}
              />
              CAMERA LOCKED
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-[0.1em] text-white sm:text-3xl">
          {chapter.title}
        </h3>

        <div className="mt-4 flex items-baseline gap-3 border-y border-white/10 py-3">
          <span
            className="font-display text-3xl font-extrabold tracking-wider"
            style={{ color: accentHex }}
          >
            {chapter.metric}
          </span>
          <span className="font-tech text-[11px] font-semibold tracking-[0.22em] text-zinc-400">
            {chapter.metricLabel}
          </span>
        </div>

        <p className="mt-4 font-sans text-sm leading-relaxed text-zinc-300">
          {chapter.description}
        </p>

        <ul className="mt-5 space-y-2">
          {chapter.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2 font-sans text-xs text-zinc-300">
              <ChevronRight className="h-3.5 w-3.5 shrink-0" style={{ color: accentHex }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onActivate(chapter.id)}
          className="hex-clip-sm mt-6 flex w-full items-center justify-center gap-2 border border-white/20 bg-white/[0.06] py-2.5 font-display text-[10px] font-bold tracking-[0.24em] text-white transition-all hover:border-white/40 hover:bg-white/15"
        >
          <Crosshair className="h-3.5 w-3.5" style={{ color: accentHex }} />
          <span>FOCUS 3D CAMERA</span>
        </button>
      </article>
    </div>
  )
}

export function AeroCraftsmanship({
  accentHex,
  activeChapterId,
  onActivateChapter,
}: AeroCraftsmanshipProps) {
  return (
    <section
      id="models"
      className="pointer-events-none relative z-10 px-4 py-12 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 max-w-xl">
          <p
            className="font-tech text-xs font-semibold tracking-[0.38em]"
            style={{ color: accentHex }}
          >
            AERODYNAMICS &amp; CRAFTSMANSHIP
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[0.12em] text-white sm:text-4xl">
            ENGINEERED BY THE WIND
          </h2>
        </div>

        {AERO_CHAPTERS.map((chapter, idx) => (
          <ChapterCard
            key={chapter.id}
            chapter={chapter}
            accentHex={accentHex}
            isActive={activeChapterId === chapter.id}
            alignRight={idx % 2 === 1}
            onActivate={onActivateChapter}
          />
        ))}
      </div>
    </section>
  )
}
