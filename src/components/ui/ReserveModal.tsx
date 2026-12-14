import { useState, type FormEvent } from 'react'
import { Calendar, CheckCircle2, MapPin, ShieldCheck, X } from 'lucide-react'
import { SHOWROOM_LOCATIONS, type PaintOption } from '../../data/config'
import type { LamborghiniModel } from '../../data/models'

interface ReserveModalProps {
  isOpen: boolean
  onClose: () => void
  selectedPaint: PaintOption
  activeModel: LamborghiniModel
}

export function ReserveModal({
  isOpen,
  onClose,
  selectedPaint,
  activeModel,
}: ReserveModalProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [showroom, setShowroom] = useState(SHOWROOM_LOCATIONS[0])
  const [preferredDate, setPreferredDate] = useState('2027-01-15')
  const [experienceType, setExperienceType] = useState<'showroom' | 'track'>('showroom')
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
    >
      <div className="glass-hud hex-clip relative max-h-[92vh] w-full max-w-xl overflow-y-auto p-5 sm:p-7">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border"
              style={{
                borderColor: selectedPaint.accentHex,
                backgroundColor: `${selectedPaint.accentHex}18`,
              }}
            >
              <CheckCircle2 className="h-8 w-8" style={{ color: selectedPaint.accentHex }} />
            </div>
            <p className="mt-5 font-tech text-xs font-semibold tracking-[0.36em] text-zinc-400">
              CONCIERGE CONFIRMATION
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[0.12em] text-white">
              PRIVATE APPOINTMENT REGISTERED
            </h3>
            <p className="mx-auto mt-3 max-w-md font-sans text-sm text-zinc-300">
              Thank you, <span className="font-semibold text-white">{fullName || 'Guest'}</span>. Our Ad Personam specialist at{' '}
              <span className="text-white">{showroom}</span> will confirm your{' '}
              <span className="text-white">{selectedPaint.name}</span> {activeModel.name}{' '}
              {experienceType === 'track' ? 'private track experience' : 'showroom viewing'} for{' '}
              <span className="text-white">{preferredDate}</span>.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="hex-clip-sm mt-7 px-8 py-3 font-display text-xs font-bold tracking-[0.24em] text-black transition-all hover:brightness-110"
              style={{ backgroundColor: selectedPaint.accentHex }}
            >
              RETURN TO SHOWROOM
            </button>
          </div>
        ) : (
          <>
            <p
              className="font-tech text-xs font-semibold tracking-[0.36em]"
              style={{ color: selectedPaint.accentHex }}
            >
              AD PERSONAM PRIVATE CONCIERGE
            </p>
            <h3
              id="reserve-modal-title"
              className="mt-2 font-display text-2xl font-bold tracking-[0.12em] text-white"
            >
              RESERVE A PRIVATE VIEWING
            </h3>

            {/* Selected configuration badge with real model photo */}
            <div className="mt-4 flex items-center justify-between gap-3 border border-white/10 bg-black/50 p-2.5 pr-4">
              <div className="flex items-center gap-3">
                <img
                  src={activeModel.image}
                  alt={`Lamborghini ${activeModel.name}`}
                  className="h-12 w-20 shrink-0 object-cover border border-white/15"
                />
                <div>
                  <span className="block font-tech text-[10px] tracking-[0.28em] text-zinc-400">
                    CONFIGURED SPEC • {activeModel.powerCv} CV
                  </span>
                  <span className="flex items-center gap-2 font-display text-xs font-semibold tracking-[0.14em] text-white">
                    <span>{activeModel.name.toUpperCase()}</span>
                    <span className="text-zinc-500">•</span>
                    <span style={{ color: selectedPaint.accentHex }}>
                      {selectedPaint.name.toUpperCase()}
                    </span>
                  </span>
                </div>
              </div>
              <span
                className="hex-badge hidden h-6 w-6 shrink-0 sm:block"
                style={{
                  backgroundColor: selectedPaint.hex,
                  boxShadow: `0 0 12px ${selectedPaint.hex}88`,
                }}
              />
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              {/* Experience Type */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setExperienceType('showroom')}
                  className={`hex-clip-sm border py-2.5 font-display text-[10px] font-bold tracking-[0.2em] transition-all ${
                    experienceType === 'showroom'
                      ? 'border-transparent text-black'
                      : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/35'
                  }`}
                  style={
                    experienceType === 'showroom'
                      ? { backgroundColor: selectedPaint.accentHex }
                      : undefined
                  }
                >
                  PRIVATE SHOWROOM
                </button>
                <button
                  type="button"
                  onClick={() => setExperienceType('track')}
                  className={`hex-clip-sm border py-2.5 font-display text-[10px] font-bold tracking-[0.2em] transition-all ${
                    experienceType === 'track'
                      ? 'border-transparent text-black'
                      : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/35'
                  }`}
                  style={
                    experienceType === 'track'
                      ? { backgroundColor: selectedPaint.accentHex }
                      : undefined
                  }
                >
                  TEST DRIVE EXPERIENCE
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-tech text-[11px] font-semibold tracking-[0.26em] text-zinc-400">
                    FULL NAME *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Lorenzo Bellini"
                    className="w-full border border-white/15 bg-black/60 px-3.5 py-2.5 font-sans text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-white/50"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-tech text-[11px] font-semibold tracking-[0.26em] text-zinc-400">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@atelier.it"
                    className="w-full border border-white/15 bg-black/60 px-3.5 py-2.5 font-sans text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-white/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-tech text-[11px] font-semibold tracking-[0.26em] text-zinc-400">
                    TELEPHONE
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+39 051 959 7282"
                    className="w-full border border-white/15 bg-black/60 px-3.5 py-2.5 font-sans text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-white/50"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 font-tech text-[11px] font-semibold tracking-[0.26em] text-zinc-400">
                    <Calendar className="h-3 w-3" />
                    <span>PREFERRED DATE</span>
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border border-white/15 bg-black/60 px-3.5 py-2.5 font-sans text-sm text-white outline-none transition-colors focus:border-white/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-tech text-[11px] font-semibold tracking-[0.26em] text-zinc-400">
                  <MapPin className="h-3 w-3" />
                  <span>LAMBORGHINI LOUNGE / DEALERSHIP</span>
                </label>
                <select
                  value={showroom}
                  onChange={(e) => setShowroom(e.target.value)}
                  className="w-full border border-white/15 bg-[#0e0f12] px-3.5 py-2.5 font-sans text-sm text-white outline-none transition-colors focus:border-white/50"
                >
                  {SHOWROOM_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="hex-clip-sm mt-2 flex w-full items-center justify-center gap-2 py-3.5 font-display text-xs font-bold tracking-[0.26em] text-black transition-all hover:brightness-110"
                style={{
                  backgroundColor: selectedPaint.accentHex,
                  boxShadow: `0 0 26px ${selectedPaint.accentHex}44`,
                }}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>REQUEST PRIVATE INVITATION</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
