<template>
  <section id="moments" class="rv moments-section">
    <p class="moments-eyebrow">Sweet keepsakes</p>
    <h2 class="moments-heading">Captured moments</h2>
    <p class="moments-subtitle">Tap any photograph for a closer look</p>

    <div class="polaroid-stage">
      <button
        v-for="(photo, idx) in photos"
        :key="photo.title"
        type="button"
        class="polaroid-card"
        :class="`polaroid-${idx}`"
        :aria-label="`View larger photo: ${photo.title}`"
        @click="activePhoto = photo"
      >
        <span class="polaroid-tape" aria-hidden="true"></span>
        <div class="polaroid-img-wrap">
          <img
            :src="photo.src"
            :alt="photo.alt"
            class="polaroid-img"
            :style="{ objectPosition: photo.position }"
          />
        </div>
        <span class="polaroid-caption">{{ photo.caption }}</span>
        <span class="polaroid-sub">{{ photo.tag }}</span>
      </button>
    </div>

    <!-- Lightbox preview -->
    <div
      v-if="activePhoto"
      class="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="activePhoto.title"
      @click.self="activePhoto = null"
    >
      <div class="lightbox-card">
        <button
          type="button"
          class="lightbox-close"
          aria-label="Close photo preview"
          @click="activePhoto = null"
        >
          ✕
        </button>
        <img :src="activePhoto.src" :alt="activePhoto.alt" class="lightbox-img" />
        <p class="lightbox-caption">{{ activePhoto.caption }}</p>
        <p class="lightbox-note">{{ activePhoto.note }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import traditionalPortraitImg from '../assets/images/couple-portrait2.jpg'
import mandapPortraitImg from '../assets/images/couple-portrait.png'
import heroInnovaImg from '../assets/images/hero-innova.jpg'

const activePhoto = ref(null)

const photos = [
  {
    title: 'Traditional Grace',
    caption: 'Traditional Grace',
    tag: 'Kasavu & Jasmine',
    note: 'Dressed in timeless Kerala kasavu beneath marigold and jasmine garlands.',
    src: traditionalPortraitImg,
    alt: 'Ajith in cream mundu and shirt with Tincy in white and gold kasavu saree in front of marigold garlands and brass lamps',
    position: '50% 18%',
  },
  {
    title: 'Under the Lights',
    caption: 'Under the Lights',
    tag: 'Floral Mandap',
    note: 'Warm evening lights, soft blooms, and smiles ready for forever.',
    src: mandapPortraitImg,
    alt: 'Ajith and Tincy standing together beneath pastel roses and chandeliers',
    position: '50% 20%',
  },
  {
    title: 'Sunset Drive',
    caption: 'Sunset Drive',
    tag: 'Just Married Ride',
    note: 'Cruising along sunlit Kerala palm roads into our next adventure.',
    src: heroInnovaImg,
    alt: 'Illustration of Ajith and Tincy waving from a white Innova Crysta on a Kerala sunset road',
    position: '50% 45%',
  },
]

function onKeyDown(e) {
  if (e.key === 'Escape' && activePhoto.value) {
    activePhoto.value = null
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<style scoped>
.moments-section {
  padding: 40px 18px 46px;
  text-align: center;
  background: linear-gradient(180deg, #FFFDF8 0%, #FAF0F2 48%, #F8F4EA 100%);
}

.moments-eyebrow {
  margin: 0 0 6px;
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--plum-berry);
  font-weight: 600;
}

.moments-heading {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 34px;
  line-height: 1.1;
  color: var(--ink-forest);
}

.moments-subtitle {
  margin: 6px 0 24px;
  font-size: 13px;
  color: var(--ink-sage);
}

.polaroid-stage {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}

.polaroid-card {
  position: relative;
  border: 1px solid rgba(201, 164, 92, 0.35);
  background: #FFFDF8;
  padding: 9px 9px 14px;
  border-radius: 10px;
  box-shadow: 0 12px 26px rgba(47, 62, 44, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  text-align: center;
  font-family: inherit;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease;
}

.polaroid-0 {
  transform: rotate(-2.2deg);
}

.polaroid-1 {
  transform: rotate(2deg) translateY(8px);
}

.polaroid-2 {
  grid-column: 1 / -1;
  max-width: 260px;
  width: 100%;
  margin: 8px auto 0;
  transform: rotate(-0.8deg);
}

.polaroid-card:hover {
  transform: translateY(-4px) rotate(0deg) scale(1.02);
  box-shadow: 0 18px 34px rgba(47, 62, 44, 0.18);
  z-index: 2;
}

.polaroid-tape {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  width: 44px;
  height: 14px;
  background: rgba(242, 214, 198, 0.78);
  border: 1px solid rgba(166, 124, 55, 0.22);
  border-radius: 2px;
}

.polaroid-img-wrap {
  width: 100%;
  aspect-ratio: 4 / 4.6;
  overflow: hidden;
  border-radius: 5px;
  background: #EFE7D8;
}

.polaroid-2 .polaroid-img-wrap {
  aspect-ratio: 16 / 10;
}

.polaroid-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.polaroid-caption {
  margin-top: 10px;
  font-family: 'Great Vibes', cursive;
  font-size: 24px;
  line-height: 1.1;
  color: var(--ink-espresso);
}

.polaroid-sub {
  margin-top: 2px;
  font-size: 10.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-sage);
  font-weight: 600;
}

.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: rgba(34, 46, 31, 0.72);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.lightbox-card {
  position: relative;
  width: 100%;
  max-width: 360px;
  background: #FFFDF8;
  border-radius: 16px;
  padding: 14px 14px 18px;
  border: 1px solid rgba(201, 164, 92, 0.45);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
  text-align: center;
}

.lightbox-close {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: rgba(47, 62, 44, 0.85);
  color: #FFFDF6;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-img {
  width: 100%;
  max-height: 62vh;
  object-fit: contain;
  border-radius: 10px;
  display: block;
  background: #F4EDE0;
}

.lightbox-caption {
  margin: 12px 0 4px;
  font-family: 'Great Vibes', cursive;
  font-size: 30px;
  color: var(--ink-espresso);
}

.lightbox-note {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--ink-sage);
}

@media (prefers-reduced-motion: reduce) {
  .polaroid-0,
  .polaroid-1,
  .polaroid-2 {
    transform: none;
  }
}
</style>
