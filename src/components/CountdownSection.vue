<template>
  <section class="rv countdown-section">
    <svg class="leaf-accent leaf-left" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M10 70 C24 44 44 26 70 12" stroke="#C9A45C" stroke-width="1.2" fill="none" opacity="0.4" />
      <path d="M24 48 C16 36 18 22 30 18 C36 28 34 40 24 48Z" fill="#A9BBA0" opacity="0.22" />
      <path d="M44 30 C44 18 54 10 66 12 C62 24 54 30 44 30Z" fill="#C9A45C" opacity="0.22" />
    </svg>
    <svg class="leaf-accent leaf-right" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M10 70 C24 44 44 26 70 12" stroke="#C9A45C" stroke-width="1.2" fill="none" opacity="0.4" />
      <path d="M24 48 C16 36 18 22 30 18 C36 28 34 40 24 48Z" fill="#A9BBA0" opacity="0.22" />
      <path d="M44 30 C44 18 54 10 66 12 C62 24 54 30 44 30Z" fill="#C9A45C" opacity="0.22" />
    </svg>

    <p class="countdown-heading">Counting down to forever</p>
    <p class="countdown-names">Ajith &amp; Tincy</p>

    <div class="countdown-grid">
      <div v-for="unit in units" :key="unit.label" class="countdown-cell">
        <div class="countdown-value">{{ unit.value }}</div>
        <div class="countdown-label">{{ unit.label }}</div>
      </div>
    </div>

    <div class="blessing-bar">
      <button
        type="button"
        class="btn blessing-btn"
        @click="sendLove"
      >
        <span class="blessing-heart" aria-hidden="true">♥</span>
        <span>{{ loveSent ? 'Love sent to Ajith & Tincy!' : 'Tap to send love & blessings' }}</span>
      </button>

      <div class="burst-layer" aria-hidden="true">
        <span
          v-for="item in bursts"
          :key="item.id"
          class="burst-heart"
          :style="{ left: item.left, '--drift-x': item.drift }"
        >
          {{ item.symbol }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  weddingDate: {
    type: String,
    default: '2027-01-09T10:00:00+05:30',
  },
})

const now = ref(Date.now())
const loveSent = ref(false)
const bursts = ref([])
let timer = null
let resetLoveTimer = null
let burstId = 0

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
  clearTimeout(resetLoveTimer)
})

const pad = (n) => String(n).padStart(2, '0')

const units = computed(() => {
  const target = new Date(props.weddingDate).getTime()
  const diff = Math.max(0, Math.floor((target - now.value) / 1000))

  return [
    { label: 'Days', value: String(Math.floor(diff / 86400)) },
    { label: 'Hours', value: pad(Math.floor((diff % 86400) / 3600)) },
    { label: 'Mins', value: pad(Math.floor((diff % 3600) / 60)) },
    { label: 'Secs', value: pad(diff % 60) },
  ]
})

function sendLove() {
  loveSent.value = true
  clearTimeout(resetLoveTimer)
  resetLoveTimer = setTimeout(() => {
    loveSent.value = false
  }, 2400)

  const symbols = ['♥', '✿', '♥', '✦', '♥']
  const batch = Array.from({ length: 6 }, (_, i) => {
    const id = ++burstId
    return {
      id,
      symbol: symbols[i % symbols.length],
      left: `${18 + i * 13}%`,
      drift: `${(i % 2 === 0 ? -1 : 1) * (10 + i * 4)}px`,
    }
  })

  bursts.value.push(...batch)
  setTimeout(() => {
    const ids = new Set(batch.map((b) => b.id))
    bursts.value = bursts.value.filter((b) => !ids.has(b.id))
  }, 1250)
}
</script>

<style scoped>
.countdown-section {
  position: relative;
  overflow: hidden;
  padding: 40px 20px 36px;
  background: radial-gradient(circle at 50% 10%, #3E523A 0%, #2B3B28 70%, #22301F 100%);
  color: var(--bg-cream);
  text-align: center;
  border-top: 2px solid rgba(201, 164, 92, 0.45);
  border-bottom: 2px solid rgba(201, 164, 92, 0.45);
}

.leaf-accent {
  position: absolute;
  width: 78px;
  height: 78px;
  pointer-events: none;
}

.leaf-left {
  top: 4px;
  left: 4px;
}

.leaf-right {
  bottom: 4px;
  right: 4px;
  transform: rotate(180deg);
}

.countdown-heading {
  margin: 0 0 18px;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 24px;
  color: #F4E6C8;
}

.countdown-names {
  margin: -10px 0 20px;
  font-family: 'Great Vibes', cursive;
  font-size: 36px;
  color: #FFFDF6;
}

.countdown-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.countdown-cell {
  padding: 16px 0 14px;
  background: rgba(255, 253, 246, 0.08);
  border: 1px solid rgba(201, 164, 92, 0.42);
  border-radius: 14px;
  box-shadow: inset 0 1px 0 rgba(255, 253, 246, 0.14);
}

.countdown-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px;
  font-weight: 600;
  line-height: 1;
  color: #FFFDF6;
}

.countdown-label {
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin-top: 7px;
  color: #D7DEC9;
}

.blessing-bar {
  position: relative;
  margin-top: 22px;
  display: flex;
  justify-content: center;
}

.blessing-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid rgba(232, 180, 188, 0.5);
  background: rgba(255, 248, 249, 0.1);
  color: #FCE9ED;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
}

.blessing-btn:hover {
  background: rgba(255, 248, 249, 0.18);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.22);
}

.blessing-heart {
  color: #F38CA9;
  font-size: 15px;
}

.burst-layer {
  position: absolute;
  inset: -40px 0 0;
  pointer-events: none;
}

.burst-heart {
  position: absolute;
  bottom: 24px;
  font-size: 16px;
  color: #F59AB3;
  animation: burstFloat 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes burstFloat {
  0% {
    opacity: 0;
    transform: translate(0, 0) scale(0.6);
  }
  20% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(var(--drift-x, 0px), -72px) scale(1.25);
  }
}

@media (prefers-reduced-motion: reduce) {
  .burst-heart {
    animation: none;
    opacity: 0;
  }
}
</style>
