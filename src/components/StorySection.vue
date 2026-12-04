<template>
  <section class="rv story-section">
    <div class="portrait-wrap">
      <!-- Decorative jasmine & rose sprigs around the arch -->
      <svg class="arch-sprig arch-sprig-left" viewBox="0 0 70 90" aria-hidden="true">
        <path d="M52 82 C36 60 22 40 16 14" stroke="#5B7452" stroke-width="1.4" fill="none" />
        <path d="M38 60 C22 56 12 46 14 34 C26 36 36 46 38 60Z" fill="#9BB091" opacity="0.7" />
        <path d="M26 38 C36 28 48 26 56 34 C46 44 36 44 26 38Z" fill="#7D9672" opacity="0.6" />
        <circle cx="16" cy="14" r="5" fill="#F2CED6" />
        <circle cx="24" cy="21" r="3.5" fill="#E39BAE" />
        <circle cx="44" cy="68" r="4" fill="#FFFDF6" stroke="#C9A45C" stroke-width="1" />
      </svg>

      <svg class="arch-sprig arch-sprig-right" viewBox="0 0 70 90" aria-hidden="true">
        <path d="M52 82 C36 60 22 40 16 14" stroke="#5B7452" stroke-width="1.4" fill="none" />
        <path d="M38 60 C22 56 12 46 14 34 C26 36 36 46 38 60Z" fill="#9BB091" opacity="0.7" />
        <path d="M26 38 C36 28 48 26 56 34 C46 44 36 44 26 38Z" fill="#7D9672" opacity="0.6" />
        <circle cx="16" cy="14" r="5" fill="#F2CED6" />
        <circle cx="24" cy="21" r="3.5" fill="#E39BAE" />
        <circle cx="44" cy="68" r="4" fill="#FFFDF6" stroke="#C9A45C" stroke-width="1" />
      </svg>

      <div class="portrait-frame">
        <img
          :src="couplePortraitImg"
          alt="Ajith and Tincy smiling together beneath a floral chandelier arch"
          class="portrait-img"
        />
      </div>
    </div>

    <p class="story-eyebrow">With joy &amp; gratitude</p>
    <h2 class="story-heading">Two hearts, one beautiful beginning</h2>
    <p class="story-copy">
      With hearts full of gratitude, we invite you to share in the joy of our wedding day. Your
      presence and blessings will mean the world to us as we begin this new chapter together.
    </p>

    <div class="story-quote">
      <span class="quote-mark" aria-hidden="true">“</span>
      <p class="quote-text">Two souls, one sacred promise, and a lifetime of grace together.</p>
    </div>
  </section>
</template>

<script setup>
import couplePortraitImg from '../assets/images/couple-portrait.png'
</script>

<style scoped>
.story-section {
  padding: 54px 26px 34px;
  text-align: center;
  background: linear-gradient(180deg, var(--bg-cream) 0%, #FFFDF8 100%);
}

.portrait-wrap {
  position: relative;
  margin: 0 auto 28px;
  width: 300px;
  max-width: 100%;
}

.arch-sprig {
  position: absolute;
  width: 68px;
  height: 88px;
  pointer-events: none;
  z-index: 2;
}

.arch-sprig-left {
  left: -18px;
  bottom: 14px;
}

.arch-sprig-right {
  right: -18px;
  top: 22px;
  transform: scaleX(-1) rotate(12deg);
}

.portrait-frame {
  width: 100%;
  height: 396px;
  padding: 8px;
  box-sizing: border-box;
  border: 1.5px solid var(--gold-deep);
  border-radius: 150px 150px 14px 14px;
  background: var(--bg-ivory);
  box-shadow:
    0 16px 36px rgba(47, 62, 44, 0.16),
    inset 0 0 0 1px rgba(201, 164, 92, 0.35);
}

.portrait-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 24%;
  border-radius: 142px 142px 8px 8px;
}

.story-eyebrow {
  margin: 0 0 10px;
  font-size: 11.5px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--ink-sage);
  font-weight: 600;
}

.story-heading {
  margin: 0 0 16px;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 35px;
  line-height: 1.12;
  color: var(--ink-forest);
}

.story-copy {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.75;
  color: #33432F;
}

.story-quote {
  margin: 24px auto 0;
  padding: 14px 18px 16px;
  max-width: 310px;
  border-radius: 14px;
  background: var(--bg-blush);
  border: 1px solid rgba(217, 107, 138, 0.25);
  position: relative;
}

.quote-mark {
  display: block;
  font-family: 'Cormorant Garamond', serif;
  font-size: 32px;
  line-height: 0.6;
  color: var(--plum-berry);
  opacity: 0.55;
  margin-bottom: 4px;
}

.quote-text {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 18px;
  line-height: 1.45;
  color: #5A2842;
}
</style>
