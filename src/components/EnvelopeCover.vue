<template>
  <div class="envelope-cover" :class="{ 'is-opening': isOpening }">
    <!-- Delicate botanical corner flourishes -->
    <svg class="botanical-corner corner-top-left fl" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M8 110 C22 72 48 44 96 18" stroke="#6B8261" stroke-width="1.4" fill="none" opacity="0.5" />
      <path d="M26 78 C14 66 12 48 24 38 C34 48 36 64 26 78Z" fill="#A9BBA0" opacity="0.55" />
      <path d="M46 56 C44 38 56 22 72 22 C70 38 60 50 46 56Z" fill="#89A07E" opacity="0.45" />
      <circle cx="88" cy="24" r="5" fill="#F2D7DC" />
      <circle cx="96" cy="29" r="3.5" fill="#E8B4BC" />
      <circle cx="42" cy="84" r="4" fill="#FFFDF6" stroke="#C9A45C" stroke-width="1" />
    </svg>

    <svg class="botanical-corner corner-bottom-right fl" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M8 110 C22 72 48 44 96 18" stroke="#6B8261" stroke-width="1.4" fill="none" opacity="0.5" />
      <path d="M26 78 C14 66 12 48 24 38 C34 48 36 64 26 78Z" fill="#A9BBA0" opacity="0.55" />
      <path d="M46 56 C44 38 56 22 72 22 C70 38 60 50 46 56Z" fill="#89A07E" opacity="0.45" />
      <circle cx="88" cy="24" r="5" fill="#F2D7DC" />
      <circle cx="96" cy="29" r="3.5" fill="#E8B4BC" />
      <circle cx="42" cy="84" r="4" fill="#FFFDF6" stroke="#C9A45C" stroke-width="1" />
    </svg>

    <div class="cover-header reveal-up">
      <p class="eyebrow">With Joy &amp; Blessings</p>
      <p class="eyebrow-sub">You are warmly invited</p>
    </div>

    <button
      type="button"
      class="btn pl envelope-button"
      :disabled="isOpening"
      aria-label="Tap to open the wedding invitation envelope"
      @click="handleOpen"
    >
      <div class="envelope-stage">
        <div class="envelope-back"></div>

        <!-- Inner letter card peeking out when opened -->
        <div class="envelope-letter" aria-hidden="true">
          <span class="letter-tag">Save the Date</span>
          <span class="letter-date">9 January 2027</span>
        </div>

        <!-- Pocket folds -->
        <div class="envelope-pocket-left"></div>
        <div class="envelope-pocket-right"></div>
        <div class="envelope-pocket-bottom"></div>

        <!-- Top flap -->
        <div class="envelope-flap-wrap">
          <div class="envelope-flap"></div>
        </div>

        <!-- Wax seal -->
        <div class="envelope-seal">
          <span class="seal-ring"></span>
          <span class="seal-text">A&amp;T</span>
        </div>
      </div>
    </button>

    <div class="cover-footer reveal-up">
      <h1 class="couple-title">Ajith &amp; Tincy</h1>
      <div class="date-pill">
        <span class="pill-dot" aria-hidden="true"></span>
        <span>09 · 01 · 2027 · Piravom</span>
        <span class="pill-dot" aria-hidden="true"></span>
      </div>
      <p class="tap-hint">Tap the wax seal to open</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'

const emit = defineEmits(['open'])
const isOpening = ref(false)
let openTimer = null

function handleOpen() {
  if (isOpening.value) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    emit('open')
    return
  }

  isOpening.value = true
  openTimer = setTimeout(() => {
    emit('open')
  }, 620)
}

onUnmounted(() => {
  clearTimeout(openTimer)
})
</script>

<style scoped>
.envelope-cover {
  position: relative;
  overflow: hidden;
  min-height: max(760px, 100vh);
  min-height: max(760px, 100dvh);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
  padding: 40px 24px;
  box-sizing: border-box;
  background:
    radial-gradient(circle at 50% 25%, #FFFDF8 0%, #F7EFE4 46%, #E4ECDC 100%);
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.envelope-cover.is-opening {
  opacity: 0;
  transform: scale(1.03);
  transition-delay: 0.34s;
}

.botanical-corner {
  position: absolute;
  width: 124px;
  height: 124px;
  pointer-events: none;
}

.corner-top-left {
  top: -8px;
  left: -8px;
}

.corner-bottom-right {
  bottom: -8px;
  right: -8px;
  transform: rotate(180deg);
  animation-delay: -3.5s;
}

.cover-header {
  text-align: center;
  z-index: 1;
}

.eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--ink-sage);
  font-weight: 600;
}

.eyebrow-sub {
  margin: 6px 0 0;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 21px;
  color: var(--ink-espresso);
}

.envelope-button {
  border: 0;
  padding: 0;
  background: none;
  position: relative;
  width: 304px;
  height: 206px;
  z-index: 2;
  perspective: 900px;
}

.envelope-button:hover {
  box-shadow: none;
  transform: translateY(-4px);
}

.envelope-stage {
  position: relative;
  width: 100%;
  height: 100%;
}

.envelope-back {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: linear-gradient(160deg, #F3EBD8 0%, #E7DCBF 100%);
  border: 1px solid rgba(166, 124, 55, 0.28);
  box-shadow:
    0 22px 44px rgba(47, 62, 44, 0.2),
    0 4px 12px rgba(166, 124, 55, 0.14);
}

.envelope-letter {
  position: absolute;
  left: 16px;
  right: 16px;
  top: 14px;
  bottom: 18px;
  background: #FFFDF7;
  border-radius: 6px;
  border: 1px solid rgba(201, 164, 92, 0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 22px;
  gap: 4px;
  box-shadow: 0 2px 8px rgba(47, 62, 44, 0.08);
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.is-opening .envelope-letter {
  transform: translateY(-58px);
}

.letter-tag {
  font-size: 10px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--plum-berry);
  font-weight: 600;
}

.letter-date {
  font-family: 'Cormorant Garamond', serif;
  font-size: 20px;
  font-weight: 600;
  color: var(--ink-forest);
}

.envelope-pocket-left {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: #EFE6D1;
  clip-path: polygon(0 0, 52% 54%, 0 100%);
  z-index: 2;
}

.envelope-pocket-right {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: #EAE0C8;
  clip-path: polygon(100% 0, 48% 54%, 100% 100%);
  z-index: 2;
}

.envelope-pocket-bottom {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: linear-gradient(180deg, #F6EFE0 0%, #ECE2C9 100%);
  clip-path: polygon(0 100%, 50% 48%, 100% 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
  z-index: 3;
}

.envelope-flap-wrap {
  position: absolute;
  inset: 0;
  transform-origin: top center;
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 4;
}

.is-opening .envelope-flap-wrap {
  transform: rotateX(170deg);
  z-index: 1;
}

.envelope-flap {
  width: 100%;
  height: 100%;
  border-radius: 10px 10px 0 0;
  background: linear-gradient(180deg, #DFD4B6 0%, #D5C8A6 100%);
  clip-path: polygon(0 0, 100% 0, 50% 58%);
  filter: drop-shadow(0 4px 6px rgba(47, 62, 44, 0.14));
}

.envelope-seal {
  position: absolute;
  left: 50%;
  top: 56%;
  transform: translate(-50%, -50%);
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #C99D52 0%, #9E732D 72%, #7D581F 100%);
  color: #FFF8E6;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 6px 16px rgba(58, 36, 23, 0.34),
    inset 0 2px 3px rgba(255, 248, 230, 0.45);
  z-index: 5;
  transition: transform 0.3s ease, opacity 0.25s ease;
}

.is-opening .envelope-seal {
  transform: translate(-50%, -65%) scale(0.85);
  opacity: 0;
}

.seal-ring {
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  border: 1.5px dashed rgba(255, 248, 230, 0.55);
}

.seal-text {
  font-family: 'Cormorant Garamond', serif;
  font-size: 25px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.cover-footer {
  text-align: center;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.couple-title {
  margin: 0;
  font-family: 'Great Vibes', cursive;
  font-weight: 400;
  font-size: 56px;
  line-height: 1.08;
  color: var(--ink-espresso);
}

.date-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 253, 246, 0.85);
  border: 1px solid rgba(166, 124, 55, 0.35);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-forest);
}

.pill-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--rose-sweet);
}

.tap-hint {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--ink-sage);
  letter-spacing: 0.02em;
}
</style>
