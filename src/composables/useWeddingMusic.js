import { ref, computed, onUnmounted } from 'vue'

/**
 * Procedural ambient Web Audio API synthesizer matching the invitation's
 * 72 BPM chord arpeggio with stereo convolution reverb.
 */
export function useWeddingMusic() {
  const isPlaying = ref(false)
  const musicLabel = computed(() => (isPlaying.value ? 'Mute music' : 'Play music'))

  let ac = null
  let master = null
  let bus = null
  let loopTimer = null
  let nextT = 0
  let stepN = 0

  function startAudio(AudioCtx) {
    ac = new AudioCtx()
    master = ac.createGain()
    master.gain.value = 0

    const rev = ac.createConvolver()
    const len = Math.floor(ac.sampleRate * 2.6)
    const buf = ac.createBuffer(2, len, ac.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c)
      for (let k = 0; k < len; k++) {
        d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 2.5)
      }
    }
    rev.buffer = buf

    const wet = ac.createGain()
    wet.gain.value = 0.5
    rev.connect(wet)
    wet.connect(master)

    bus = ac.createGain()
    bus.connect(master)
    bus.connect(rev)
    master.connect(ac.destination)
  }

  function note(f, t, d, v, type, atk) {
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = type
    o.frequency.value = f
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(v, t + atk)
    g.gain.exponentialRampToValueAtTime(0.0001, t + d)
    o.connect(g)
    g.connect(bus)
    o.start(t)
    o.stop(t + d + 0.05)
  }

  function tick() {
    if (!ac) return
    const beat = 60 / 72 / 2
    const chords = [
      [261.63, 329.63, 392, 523.25],
      [220, 261.63, 329.63, 440],
      [220, 261.63, 349.23, 440],
      [196, 246.94, 293.66, 392],
    ]
    const pat = [0, 1, 2, 3, 2, 1, 2, 1]

    while (nextT < ac.currentTime + 0.5) {
      const bar = Math.floor(stepN / 8) % 4
      const pos = stepN % 8
      const ch = chords[bar]
      const t = nextT

      if (pos === 0) {
        note(ch[0] / 2, t, 4.2, 0.05, 'sine', 0.6)
        note(ch[1] / 2, t, 4.2, 0.035, 'sine', 0.8)
      }
      note(ch[pat[pos]] * (pos === 6 ? 2 : 1), t, 1.3, 0.07, 'triangle', 0.015)
      if (pos === 4 && bar % 2 === 1) {
        note(ch[3] * 2, t, 2, 0.03, 'sine', 0.02)
      }

      nextT += beat
      stepN++
    }
  }

  function toggleMusic() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    if (!ac) startAudio(AudioCtx)

    const on = !isPlaying.value
    if (on) {
      if (ac.resume) ac.resume()
      nextT = ac.currentTime + 0.1
      stepN = stepN || 0
      tick()
      clearInterval(loopTimer)
      loopTimer = setInterval(tick, 150)
      master.gain.setTargetAtTime(0.9, ac.currentTime, 0.4)
    } else {
      clearInterval(loopTimer)
      master.gain.setTargetAtTime(0, ac.currentTime, 0.3)
    }
    isPlaying.value = on
  }

  onUnmounted(() => {
    clearInterval(loopTimer)
    if (ac && ac.close) {
      ac.close()
    }
  })

  return {
    isPlaying,
    musicLabel,
    toggleMusic,
  }
}
