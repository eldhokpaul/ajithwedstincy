import { ref, computed, onMounted, onUnmounted } from 'vue'

/**
 * Procedural romantic wedding music synthesizer (66 BPM, D major).
 * Combines a warm string pad, filtered harp arpeggios, lyrical celesta/piano
 * melody, and grounding bass routed through a velvety stereo reverb.
 */
export function useWeddingMusic() {
  const isPlaying = ref(false)
  const musicLabel = computed(() => (isPlaying.value ? 'Mute music' : 'Play music'))

  let ac = null
  let master = null
  let dryBus = null
  let wetBus = null
  let loopTimer = null
  let nextT = 0
  let stepN = 0
  let wantPlaying = true

  function createWarmReverb(ctx) {
    const rev = ctx.createConvolver()
    const len = Math.floor(ctx.sampleRate * 3.2)
    const buf = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c)
      for (let k = 0; k < len; k++) {
        const env = Math.pow(1 - k / len, 2.8)
        d[k] = (Math.random() * 2 - 1) * env
      }
    }
    rev.buffer = buf

    const toneFilter = ctx.createBiquadFilter()
    toneFilter.type = 'lowpass'
    toneFilter.frequency.value = 2600

    const wetGain = ctx.createGain()
    wetGain.gain.value = 0.44

    rev.connect(toneFilter)
    toneFilter.connect(wetGain)
    return { input: rev, output: wetGain }
  }

  function startAudio(AudioCtx) {
    ac = new AudioCtx()

    master = ac.createGain()
    master.gain.value = 0

    const compressor = ac.createDynamicsCompressor()
    compressor.threshold.value = -16
    compressor.knee.value = 18
    compressor.ratio.value = 3
    compressor.attack.value = 0.02
    compressor.release.value = 0.25

    const reverb = createWarmReverb(ac)

    dryBus = ac.createGain()
    dryBus.gain.value = 0.78

    wetBus = ac.createGain()
    wetBus.gain.value = 1

    dryBus.connect(compressor)
    wetBus.connect(reverb.input)
    reverb.output.connect(compressor)
    compressor.connect(master)
    master.connect(ac.destination)
  }

  function connectWithPan(node, panValue, sendWet = 0.65) {
    if (typeof ac.createStereoPanner === 'function') {
      const panner = ac.createStereoPanner()
      panner.pan.value = Math.max(-0.85, Math.min(0.85, panValue))
      node.connect(panner)
      panner.connect(dryBus)
      if (sendWet > 0) {
        const wetSend = ac.createGain()
        wetSend.gain.value = sendWet
        panner.connect(wetSend)
        wetSend.connect(wetBus)
      }
      return
    }
    node.connect(dryBus)
    if (sendWet > 0) node.connect(wetBus)
  }

  function playPadNote(freq, t, dur, vol, pan) {
    const filter = ac.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(750, t)
    filter.frequency.linearRampToValueAtTime(1100, t + dur * 0.4)
    filter.frequency.linearRampToValueAtTime(650, t + dur)

    const env = ac.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(vol, t + 1.1)
    env.gain.setValueAtTime(vol * 0.9, t + dur - 1.2)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)

    filter.connect(env)
    connectWithPan(env, pan, 0.85)

    for (const [type, detune, level] of [
      ['triangle', -4, 0.55],
      ['sine', 4, 0.7],
    ]) {
      const osc = ac.createOscillator()
      const g = ac.createGain()
      osc.type = type
      osc.frequency.value = freq
      osc.detune.value = detune
      g.gain.value = level
      osc.connect(g)
      g.connect(filter)
      osc.start(t)
      osc.stop(t + dur + 0.08)
    }
  }

  function playBassNote(freq, t, dur, vol) {
    const filter = ac.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 380

    const env = ac.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(vol, t + 0.08)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)

    filter.connect(env)
    connectWithPan(env, 0, 0.25)

    const osc = ac.createOscillator()
    osc.type = 'triangle'
    osc.frequency.value = freq
    osc.connect(filter)
    osc.start(t)
    osc.stop(t + dur + 0.05)

    const sub = ac.createOscillator()
    const subGain = ac.createGain()
    sub.type = 'sine'
    sub.frequency.value = freq
    subGain.gain.value = 0.65
    sub.connect(subGain)
    subGain.connect(env)
    sub.start(t)
    sub.stop(t + dur + 0.05)
  }

  function playHarpNote(freq, t, dur, vol, pan) {
    const filter = ac.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2400, t)
    filter.frequency.exponentialRampToValueAtTime(620, t + Math.min(dur, 1.4))

    const env = ac.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(vol, t + 0.014)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)

    filter.connect(env)
    connectWithPan(env, pan, 0.65)

    const body = ac.createOscillator()
    body.type = 'sine'
    body.frequency.value = freq
    body.connect(filter)
    body.start(t)
    body.stop(t + dur + 0.05)

    const shimmer = ac.createOscillator()
    const shimmerGain = ac.createGain()
    shimmer.type = 'triangle'
    shimmer.frequency.value = freq * 2
    shimmerGain.gain.value = 0.16
    shimmer.connect(shimmerGain)
    shimmerGain.connect(filter)
    shimmer.start(t)
    shimmer.stop(t + dur + 0.05)
  }

  function playMelodyNote(freq, t, dur, vol, pan = 0.08) {
    const filter = ac.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(3000, t)
    filter.frequency.exponentialRampToValueAtTime(950, t + Math.min(dur, 1.6))

    const env = ac.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(vol, t + 0.022)
    env.gain.exponentialRampToValueAtTime(vol * 0.42, t + dur * 0.45)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)

    filter.connect(env)
    connectWithPan(env, pan, 0.8)

    const fundamental = ac.createOscillator()
    fundamental.type = 'sine'
    fundamental.frequency.value = freq
    fundamental.connect(filter)
    fundamental.start(t)
    fundamental.stop(t + dur + 0.06)

    const warmth = ac.createOscillator()
    const warmthGain = ac.createGain()
    warmth.type = 'triangle'
    warmth.frequency.value = freq
    warmthGain.gain.value = 0.28
    warmth.connect(warmthGain)
    warmthGain.connect(filter)
    warmth.start(t)
    warmth.stop(t + dur + 0.06)

    const celesta = ac.createOscillator()
    const celestaGain = ac.createGain()
    celesta.type = 'sine'
    celesta.frequency.value = freq * 2
    celestaGain.gain.setValueAtTime(0.14, t)
    celestaGain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(dur * 0.5, 0.7))
    celesta.connect(celestaGain)
    celestaGain.connect(filter)
    celesta.start(t)
    celesta.stop(t + dur + 0.06)
  }

  // 8-bar romantic D-major wedding progression (Canon-inspired descending bass)
  const bars = [
    // 0: D major
    { bass: 146.83, pad: [293.66, 369.99, 440.0], arp: [220.0, 293.66, 369.99, 440.0, 587.33] },
    // 1: A / C#
    { bass: 138.59, pad: [277.18, 329.63, 440.0], arp: [220.0, 277.18, 329.63, 440.0, 554.37] },
    // 2: B minor
    { bass: 123.47, pad: [246.94, 293.66, 369.99], arp: [185.0, 246.94, 293.66, 369.99, 493.88] },
    // 3: F# minor / A
    { bass: 110.0, pad: [220.0, 277.18, 369.99], arp: [185.0, 220.0, 277.18, 369.99, 440.0] },
    // 4: G major
    { bass: 98.0, pad: [196.0, 246.94, 293.66], arp: [196.0, 246.94, 293.66, 392.0, 493.88] },
    // 5: D / F#
    { bass: 185.0, pad: [293.66, 369.99, 440.0], arp: [185.0, 220.0, 293.66, 369.99, 440.0] },
    // 6: G major (warm 9th)
    { bass: 98.0, pad: [196.0, 246.94, 329.63], arp: [196.0, 246.94, 293.66, 392.0, 587.33] },
    // 7: Asus4 -> A major
    {
      bass: 110.0,
      pad: [220.0, 277.18, 329.63],
      arp: [220.0, 277.18, 329.63, 440.0, 554.37],
      arpEarly: [220.0, 293.66, 329.63, 440.0, 587.33],
    },
  ]

  // 16-bar lyrical melody (bars 0-7 intimate theme, bars 8-15 soaring variation)
  const melody = {
    0: { 0: [739.99, 1.9], 4: [880.0, 1.0], 6: [739.99, 0.95] },
    1: { 0: [659.25, 1.9], 4: [554.37, 1.0], 6: [659.25, 0.95] },
    2: { 0: [587.33, 1.9], 4: [739.99, 1.0], 6: [587.33, 0.95] },
    3: { 0: [554.37, 1.9], 4: [440.0, 1.0], 6: [554.37, 0.95] },
    4: { 0: [493.88, 1.9], 4: [587.33, 1.0], 6: [783.99, 0.95] },
    5: { 0: [739.99, 1.4], 3: [659.25, 0.7], 4: [587.33, 1.6] },
    6: { 0: [493.88, 1.0], 2: [587.33, 1.0], 4: [783.99, 1.2], 6: [739.99, 0.95] },
    7: { 0: [659.25, 1.7], 4: [587.33, 0.95], 6: [554.37, 1.1] },

    8: { 0: [587.33, 1.0], 2: [739.99, 1.0], 4: [880.0, 1.8] },
    9: { 0: [880.0, 1.4], 3: [739.99, 0.7], 4: [659.25, 1.1], 6: [880.0, 0.95] },
    10: { 0: [739.99, 1.4], 3: [587.33, 0.7], 4: [493.88, 1.0], 6: [587.33, 0.95] },
    11: { 0: [554.37, 1.6], 4: [659.25, 1.0], 6: [739.99, 0.95] },
    12: { 0: [783.99, 1.4], 3: [739.99, 0.7], 4: [659.25, 1.0], 6: [587.33, 0.95] },
    13: { 0: [739.99, 1.7], 4: [440.0, 1.0], 6: [587.33, 0.95] },
    14: { 0: [659.25, 1.0], 2: [587.33, 1.0], 4: [493.88, 1.0], 6: [587.33, 0.95] },
    15: { 0: [659.25, 1.8], 4: [440.0, 1.0], 6: [554.37, 1.05] },
  }

  const arpPattern = [0, 1, 2, 4, 3, 2, 1, 2]
  const eighth = 60 / 66 / 2

  function tick() {
    if (!ac || ac.state !== 'running') return

    while (nextT < ac.currentTime + 0.55) {
      const phraseBar = Math.floor(stepN / 8) % 16
      const chordBar = phraseBar % 8
      const pos = stepN % 8
      const barData = bars[chordBar]
      const t = nextT

      if (pos === 0) {
        playBassNote(barData.bass, t, eighth * 7.6, 0.14)
        playPadNote(barData.pad[0], t, eighth * 8.4, 0.045, -0.35)
        playPadNote(barData.pad[1], t, eighth * 8.4, 0.04, 0.35)
        playPadNote(barData.pad[2], t, eighth * 8.4, 0.032, 0)
      }

      const arpNotes = pos < 4 && barData.arpEarly ? barData.arpEarly : barData.arp
      const arpFreq = arpNotes[arpPattern[pos]]
      const arpPan = ((pos - 3.5) / 3.5) * 0.45
      const arpAccent = pos === 0 || pos === 4 ? 0.068 : 0.052
      playHarpNote(arpFreq, t, 1.75, arpAccent, arpPan)

      const melBar = melody[phraseBar]
      if (melBar && melBar[pos]) {
        const [freq, dur] = melBar[pos]
        const isSecondHalf = phraseBar >= 8
        playMelodyNote(freq, t, dur, isSecondHalf ? 0.095 : 0.082, 0.08)
        if (isSecondHalf && pos === 0) {
          playMelodyNote(freq / 2, t, dur * 0.9, 0.032, -0.15)
        }
      }

      nextT += eighth
      stepN++
    }
  }

  function beginPlayback() {
    if (!ac || ac.state !== 'running' || !wantPlaying) return
    if (isPlaying.value) return
    stepN = stepN - (stepN % 8)
    nextT = ac.currentTime + 0.08
    tick()
    clearInterval(loopTimer)
    loopTimer = setInterval(tick, 140)
    master.gain.setTargetAtTime(0.85, ac.currentTime, 0.45)
    isPlaying.value = true
    removeUnlockListeners()
  }

  function startMusic() {
    wantPlaying = true
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    if (!ac) startAudio(AudioCtx)

    if (ac.state === 'running') {
      beginPlayback()
      return
    }

    if (ac.resume) {
      ac.resume()
        .then(() => {
          beginPlayback()
        })
        .catch(() => {
          // Autoplay blocked until next user gesture; unlock listeners handle resume.
        })
    }
  }

  function stopMusic() {
    wantPlaying = false
    clearInterval(loopTimer)
    loopTimer = null
    if (ac && master) {
      master.gain.setTargetAtTime(0, ac.currentTime, 0.18)
    }
    isPlaying.value = false
  }

  function toggleMusic() {
    if (isPlaying.value) {
      stopMusic()
    } else {
      startMusic()
    }
  }

  function handleUnlockGesture() {
    if (!wantPlaying || isPlaying.value) {
      removeUnlockListeners()
      return
    }
    startMusic()
  }

  function addUnlockListeners() {
    window.addEventListener('pointerdown', handleUnlockGesture, { passive: true })
    window.addEventListener('keydown', handleUnlockGesture, { passive: true })
  }

  function removeUnlockListeners() {
    window.removeEventListener('pointerdown', handleUnlockGesture)
    window.removeEventListener('keydown', handleUnlockGesture)
  }

  onMounted(() => {
    addUnlockListeners()
    startMusic()
  })

  onUnmounted(() => {
    removeUnlockListeners()
    clearInterval(loopTimer)
    if (ac && ac.close) {
      ac.close()
    }
  })

  return {
    isPlaying,
    musicLabel,
    startMusic,
    toggleMusic,
  }
}
