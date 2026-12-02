<template>
  <section class="rv countdown-section">
    <p class="countdown-heading">Counting down to forever</p>
    <p class="countdown-names">Ajith &amp; Tincy</p>
    <div class="countdown-grid">
      <div v-for="unit in units" :key="unit.label" class="countdown-cell">
        <div class="countdown-value">{{ unit.value }}</div>
        <div class="countdown-label">{{ unit.label }}</div>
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
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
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
</script>

<style scoped>
.countdown-section {
  padding: 40px 20px;
  background: #2F3E2C;
  color: #F8F4EA;
  text-align: center;
}

.countdown-heading {
  margin: 0 0 20px;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 24px;
}

.countdown-names {
  margin: -10px 0 18px;
  font-family: 'Great Vibes', cursive;
  font-size: 34px;
}

.countdown-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.countdown-cell {
  padding: 16px 0;
  border: 1px solid #A9BBA0;
  border-radius: 12px;
}

.countdown-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px;
  font-weight: 600;
  line-height: 1;
}

.countdown-label {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-top: 6px;
}
</style>
