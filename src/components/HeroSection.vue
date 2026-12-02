<template>
  <section class="hero-section">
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

    <div class="hero-header">
      <p class="hero-eyebrow">The wedding of</p>
      <h1 class="hero-title">Ajith &amp; Tincy</h1>
      <p class="hero-subtitle">We’re Getting Married!</p>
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
      <p class="hero-date">SATURDAY · 9 JANUARY 2027</p>
      <p class="hero-venue">10:00 AM · Holy Kings Knanaya Church, Piravom</p>
      <a class="btn hero-cta" href="#events">View celebrations</a>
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
</script>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  padding: 44px 0 48px;
  text-align: center;
  background: linear-gradient(180deg, #F6C9A5 0%, #F7D9B4 36%, #F8E7C6 68%, #F8F4EA 100%);
}

.palm-horizon {
  position: absolute;
  left: 0;
  right: 0;
  top: 150px;
  height: 120px;
  overflow: hidden;
  opacity: 0.5;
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
  margin: 0 0 2px;
  font-size: 12px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #6B3F1D;
  font-weight: 600;
}

.hero-title {
  margin: 0;
  font-family: 'Great Vibes', cursive;
  font-weight: 400;
  font-size: 68px;
  line-height: 1.1;
  color: #3A2417;
}

.hero-subtitle {
  margin: 6px 0 0;
  font-size: 19px;
  font-weight: 500;
  color: #3A2417;
}

.hero-scene {
  position: relative;
  margin-top: 22px;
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
  padding: 20px 24px 0;
}

.hero-date {
  margin: 0 0 4px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.hero-venue {
  margin: 0;
  font-size: 14px;
  color: #3F2A1A;
}

.hero-cta {
  margin-top: 24px;
  min-height: 48px;
  padding: 0 32px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: #2F3E2C;
  color: #F8F4EA;
  font-size: 14px;
  font-weight: 600;
}
</style>
