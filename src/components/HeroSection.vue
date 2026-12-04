<template>
  <section class="hero-section">
    <!-- Twinkling sunset sparkles -->
    <svg
      v-for="(sparkle, idx) in sparkles"
      :key="'sp-' + idx"
      class="twinkle sky-sparkle"
      :style="{ left: sparkle.left, top: sparkle.top, animationDelay: sparkle.delay }"
      :width="sparkle.size"
      :height="sparkle.size"
      viewBox="0 0 24 24"
      fill="#FFF8DF"
      aria-hidden="true"
    >
      <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" />
    </svg>

    <div class="palm-horizon" aria-hidden="true">
      <div class="drift">
        <svg
          v-for="copy in 2"
          :key="copy"
          class="palm-row-svg"
          viewBox="0 0 390 120"
          aria-hidden="true"
        >
          <g
            v-for="(palm, idx) in palms"
            :key="idx"
            :transform="`translate(${palm.x},0) scale(${palm.scale})`"
          >
            <g fill="#3B5A2A">
              <path d="M-3,120 C0,80 2,50 8,22 L12,22 C8,50 6,80 4,120Z" />
              <path d="M10,22 C-8,8 -26,14 -34,34 C-18,22 -4,20 10,22Z" />
              <path d="M10,22 C28,6 48,12 54,32 C38,20 22,19 10,22Z" />
              <path d="M10,22 C2,0 -10,-6 -22,-4 C-8,2 2,10 10,22Z" />
              <path d="M10,22 C18,0 32,-4 42,-2 C28,4 18,10 10,22Z" />
              <path d="M10,22 C8,4 10,-8 12,-14 C16,-2 14,10 10,22Z" />
            </g>
          </g>
        </svg>
      </div>
    </div>

    <div class="hero-header reveal-up">
      <p class="hero-eyebrow">Together with their families</p>
      <h1 class="hero-title">Ajith &amp; Tincy</h1>
      <p class="hero-subtitle">We’re Getting Married!</p>
      <div class="hero-ornament" aria-hidden="true">
        <span class="ornament-line"></span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#D96B8A">
          <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" />
        </svg>
        <span class="ornament-line"></span>
      </div>
    </div>

    <div class="hero-scene">
      <div class="par car-parallax">
        <div class="drive">
          <img
            :src="heroInnovaImg"
            alt="Illustration of Ajith and Tincy waving from a white Toyota Innova Crysta with a rose bouquet on the hood, on a Kerala road at sunset"
            class="hero-car-img"
          />
        </div>
      </div>

      <svg
        v-for="(heart, idx) in hearts"
        :key="idx"
        class="ht heart-icon"
        :style="{ left: heart.left, top: heart.top, animationDelay: heart.delay }"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="#E4577F"
        aria-hidden="true"
      >
        <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" />
      </svg>

      <div class="par2 frond-left">
        <div class="sway">
          <svg width="120" height="110" viewBox="0 0 120 110" aria-hidden="true">
            <path d="M60 110 C50 70 10 50 0 20 C40 30 70 55 60 110Z" fill="#2E5A28" />
            <path d="M60 110 C70 60 100 40 120 25 C100 70 80 90 60 110Z" fill="#3E7034" />
            <path d="M60 110 C58 70 62 40 56 6 C74 40 72 80 60 110Z" fill="#24491F" />
          </svg>
        </div>
      </div>

      <div class="par2 frond-right">
        <div class="sway frond-sway-delayed">
          <svg width="120" height="110" viewBox="0 0 120 110" aria-hidden="true">
            <path d="M60 110 C50 70 10 50 0 20 C40 30 70 55 60 110Z" fill="#2E5A28" />
            <path d="M60 110 C70 60 100 40 120 25 C100 70 80 90 60 110Z" fill="#3E7034" />
            <path d="M60 110 C58 70 62 40 56 6 C74 40 72 80 60 110Z" fill="#24491F" />
          </svg>
        </div>
      </div>
    </div>

    <div class="hero-footer">
      <div class="hero-badge">
        <p class="hero-date">SATURDAY · 9 JANUARY 2027</p>
        <p class="hero-venue">10:00 AM · Holy Kings Knanaya Church, Piravom</p>
      </div>
      <div class="hero-actions">
        <a class="btn hero-cta" href="#events">View celebrations</a>
        <a class="btn hero-cta-soft" href="#moments">Our moments</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import heroInnovaImg from '../assets/images/hero-innova.jpg'

const palms = [
  { x: 50, scale: 0.9 },
  { x: 190, scale: 0.7 },
  { x: 320, scale: 1 },
]

const hearts = [
  { left: '81.5%', top: '25.9%', delay: '0s' },
  { left: '86.2%', top: '30.2%', delay: '1.4s' },
  { left: '83.6%', top: '35.3%', delay: '2.6s' },
]

const sparkles = [
  { left: '14%', top: '12%', size: 11, delay: '0s' },
  { left: '85%', top: '10%', size: 13, delay: '1.1s' },
  { left: '24%', top: '23%', size: 9, delay: '2s' },
  { left: '76%', top: '21%', size: 10, delay: '0.6s' },
]
</script>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  padding: 42px 0 44px;
  text-align: center;
  background: linear-gradient(180deg, #F5C3A2 0%, #F7D7B4 34%, #F9E8C8 68%, #F8F4EA 100%);
}

.sky-sparkle {
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

.palm-horizon {
  position: absolute;
  left: 0;
  right: 0;
  top: 158px;
  height: 120px;
  overflow: hidden;
  opacity: 0.48;
}

.palm-row-svg {
  width: 50%;
  height: 120px;
  flex-shrink: 0;
}

.hero-header {
  position: relative;
  z-index: 1;
  padding: 0 24px;
}

.hero-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #6B3F1D;
  font-weight: 600;
}

.hero-title {
  margin: 0;
  font-family: 'Great Vibes', cursive;
  font-weight: 400;
  font-size: 66px;
  line-height: 1.08;
  color: var(--ink-espresso);
  text-shadow: 0 2px 14px rgba(255, 248, 224, 0.7);
}

.hero-subtitle {
  margin: 4px 0 0;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 22px;
  font-weight: 500;
  color: #4D2F1D;
}

.hero-ornament {
  margin: 12px auto 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.ornament-line {
  width: 36px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #A67C37, transparent);
}

.hero-scene {
  position: relative;
  margin-top: 18px;
  width: 100%;
  aspect-ratio: 390 / 232;
}

.car-parallax {
  position: absolute;
  left: -6.41%;
  top: 0;
  width: 112.82%;
}

.hero-car-img {
  display: block;
  width: 100%;
  height: auto;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 20%, #000 86%, transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, #000 20%, #000 86%, transparent 100%);
}

.heart-icon {
  position: absolute;
}

.frond-left {
  position: absolute;
  left: -34px;
  bottom: -14px;
  z-index: 2;
}

.frond-right {
  position: absolute;
  right: -34px;
  bottom: -14px;
  z-index: 2;
  transform: scaleX(-1);
}

.frond-sway-delayed {
  animation-delay: -2s;
}

.hero-footer {
  position: relative;
  z-index: 1;
  padding: 18px 22px 0;
}

.hero-badge {
  padding: 14px 18px;
  border-radius: 16px;
  background: rgba(255, 253, 246, 0.72);
  border: 1px solid rgba(166, 124, 55, 0.28);
  backdrop-filter: blur(6px);
  box-shadow: 0 6px 20px rgba(58, 36, 23, 0.06);
}

.hero-date {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--ink-espresso);
}

.hero-venue {
  margin: 0;
  font-size: 13.5px;
  color: #543927;
}

.hero-actions {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-cta {
  min-height: 46px;
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: var(--ink-forest);
  color: var(--bg-cream);
  font-size: 13.5px;
  font-weight: 600;
}

.hero-cta-soft {
  min-height: 46px;
  padding: 0 22px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: rgba(255, 253, 246, 0.86);
  border: 1.5px solid rgba(47, 62, 44, 0.35);
  color: var(--ink-forest);
  font-size: 13.5px;
  font-weight: 600;
}
</style>
