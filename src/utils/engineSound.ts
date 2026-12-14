/**
 * Synthesizes a short, punchy V12 engine rev using the Web Audio API.
 * Safe no-op if the browser blocks or lacks AudioContext.
 */
export function playV12RevSound(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    const now = ctx.currentTime
    const duration = 2.35

    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.001, now)
    masterGain.gain.exponentialRampToValueAtTime(0.24, now + 0.14)
    masterGain.gain.setValueAtTime(0.28, now + 0.72)
    masterGain.gain.exponentialRampToValueAtTime(0.18, now + 1.35)
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration)
    masterGain.connect(ctx.destination)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.Q.setValueAtTime(4.5, now)
    filter.frequency.setValueAtTime(220, now)
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.58)
    filter.frequency.exponentialRampToValueAtTime(950, now + 1.05)
    filter.frequency.exponentialRampToValueAtTime(2900, now + 1.38)
    filter.frequency.exponentialRampToValueAtTime(260, now + duration)
    filter.connect(masterGain)

    // V12 multi-harmonic stack (fundamental + 1.5x + 2x + 3x harmonics)
    const harmonics = [
      { mult: 1.0, type: 'sawtooth' as OscillatorType, gain: 0.45 },
      { mult: 1.5, type: 'sawtooth' as OscillatorType, gain: 0.3 },
      { mult: 2.0, type: 'triangle' as OscillatorType, gain: 0.28 },
      { mult: 3.0, type: 'sawtooth' as OscillatorType, gain: 0.16 },
    ]

    harmonics.forEach(({ mult, type, gain }) => {
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()
      osc.type = type
      oscGain.gain.value = gain

      // Idle -> sharp blip 1 -> slight drop -> high redline blip 2 -> decel
      osc.frequency.setValueAtTime(68 * mult, now)
      osc.frequency.exponentialRampToValueAtTime(245 * mult, now + 0.52)
      osc.frequency.exponentialRampToValueAtTime(165 * mult, now + 0.88)
      osc.frequency.exponentialRampToValueAtTime(315 * mult, now + 1.32)
      osc.frequency.exponentialRampToValueAtTime(72 * mult, now + duration)

      osc.connect(oscGain)
      oscGain.connect(filter)
      osc.start(now)
      osc.stop(now + duration + 0.05)
    })

    // Subtle exhaust burble / crackle on overrun
    const bufferSize = Math.floor(ctx.sampleRate * 0.6)
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (Math.random() > 0.94 ? 1 : 0.15)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer
    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 650
    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.001, now + 1.35)
    noiseGain.gain.linearRampToValueAtTime(0.14, now + 1.5)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.05)

    noise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(masterGain)
    noise.start(now + 1.35)

    setTimeout(() => {
      ctx.close().catch(() => {})
    }, (duration + 0.3) * 1000)
  } catch {
    // Ignore audio errors
  }
}
