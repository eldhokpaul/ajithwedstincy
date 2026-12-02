<template>
  <div class="envelope-cover">
    <p class="eyebrow">You are invited</p>
    <button
      type="button"
      class="btn pl envelope-button"
      aria-label="Tap to open the envelope"
      @click="$emit('open')"
    >
      <div class="envelope-body"></div>
      <div class="envelope-flap"></div>
      <div class="envelope-seal">A&amp;T</div>
    </button>
    <h1 class="couple-title">Ajith &amp; Tincy</h1>
    <p class="tap-hint">Tap the envelope to open</p>
  </div>
</template>

<script setup>
defineEmits(['open'])
</script>

<style scoped>
.envelope-cover {
  min-height: max(780px, 100vh);
  min-height: max(780px, 100dvh);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 32px 24px;
  box-sizing: border-box;
  background: radial-gradient(circle at 50% 30%, #FFFDF6, #E4EBDD);
}

.eyebrow {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #4F6548;
  font-weight: 600;
}

.envelope-button {
  border: 0;
  padding: 0;
  background: none;
  position: relative;
  width: 300px;
  height: 210px;
}

.envelope-body {
  position: absolute;
  inset: 0;
  background: #EDE5D0;
  border-radius: 6px;
  box-shadow: 0 18px 40px rgba(47, 62, 44, 0.2);
}

.envelope-flap {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  border-left: 150px solid transparent;
  border-right: 150px solid transparent;
  border-top: 120px solid #D9CFB3;
}

.envelope-seal {
  position: absolute;
  left: 112px;
  top: 84px;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #A67C37;
  color: #FFF8E6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.couple-title {
  margin: 0;
  font-family: 'Great Vibes', cursive;
  font-weight: 400;
  font-size: 56px;
  line-height: 1.1;
  text-align: center;
}

.tap-hint {
  margin: 0;
  font-size: 14px;
  color: #4F6548;
}
</style>
