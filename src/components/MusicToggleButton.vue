<template>
  <button
    type="button"
    class="btn music-toggle"
    :aria-label="label"
    @click="$emit('toggle')"
  >
    <svg
      width="24"
      height="24"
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
  z-index: 5;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 0;
  background: #A67C37;
  color: #FFF8E6;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
}
</style>
