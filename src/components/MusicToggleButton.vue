<template>
  <button
    type="button"
    class="btn music-toggle"
    :class="{ 'is-playing': isPlaying }"
    :aria-label="label"
    :title="label"
    @click="$emit('toggle')"
  >
    <span v-if="isPlaying" class="music-ring" aria-hidden="true"></span>
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9v6h4l5 4V5L8 9H4z" />
      <path v-if="isPlaying" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />
      <path v-else d="M17 9l5 6M22 9l-5 6" />
    </svg>
  </button>
</template>

<script setup>
defineProps({
  isPlaying: {
    type: Boolean,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})

defineEmits(['toggle'])
</script>

<style scoped>
.music-toggle {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 15;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 248, 230, 0.55);
  background: radial-gradient(circle at 35% 30%, #BE9145 0%, #986D27 100%);
  color: #FFF8E6;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(47, 62, 44, 0.3);
}

.music-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1.5px solid rgba(201, 164, 92, 0.65);
  animation: musicRing 2.2s ease-out infinite;
  pointer-events: none;
}

@keyframes musicRing {
  0% {
    transform: scale(0.95);
    opacity: 0.75;
  }
  100% {
    transform: scale(1.32);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .music-ring {
    animation: none;
    display: none;
  }
}
</style>
