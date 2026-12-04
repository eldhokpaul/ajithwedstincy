<template>
  <footer class="footer-section">
    <div class="footer-ornament" aria-hidden="true">
      <span class="footer-line"></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#F38CA9">
        <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" />
      </svg>
      <span class="footer-line"></span>
    </div>

    <p class="footer-tagline">With love &amp; blessings</p>
    <p class="footer-names">Ajith &amp; Tincy</p>
    <p class="footer-date">9 January 2027 · Piravom</p>

    <div class="footer-actions">
      <button type="button" class="btn footer-btn" @click="shareInvite">
        {{ shareLabel }}
      </button>
      <button type="button" class="btn footer-btn footer-btn-ghost" @click="$emit('replay')">
        Replay envelope
      </button>
    </div>

    <p class="footer-credit">
      Developed with <span aria-label="love">❤️</span> by
      <a
        class="footer-link"
        href="https://github.com/eldhokpaul"
        target="_blank"
        rel="noopener noreferrer"
      >
        Eldho
      </a>
    </p>
  </footer>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'

defineEmits(['replay'])

const shareLabel = ref('Share invitation')
let resetTimer = null

async function shareInvite() {
  const url = window.location.href
  const shareData = {
    title: 'Ajith & Tincy — Wedding Invitation',
    text: 'You are warmly invited to the wedding of Ajith & Tincy on Saturday, 9 January 2027 in Piravom.',
    url,
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData)
      return
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url)
      shareLabel.value = 'Link copied!'
    }
  } catch {
    // User cancelled share or clipboard unavailable; ignore gracefully.
  }

  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    shareLabel.value = 'Share invitation'
  }, 2400)
}

onUnmounted(() => {
  clearTimeout(resetTimer)
})
</script>

<style scoped>
.footer-section {
  padding: 44px 24px 60px;
  background: radial-gradient(circle at 50% 0%, #3A4D36 0%, #263423 100%);
  color: var(--bg-cream);
  text-align: center;
  border-top: 2px solid rgba(201, 164, 92, 0.45);
}

.footer-ornament {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.footer-line {
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-warm), transparent);
}

.footer-tagline {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 25px;
  color: #F4E6C8;
}

.footer-names {
  margin: 6px 0 0;
  font-family: 'Great Vibes', cursive;
  font-size: 56px;
  line-height: 1.08;
  color: #FFFDF6;
}

.footer-date {
  margin: 8px 0 0;
  font-size: 11.5px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #D7DEC9;
}

.footer-actions {
  margin-top: 24px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}

.footer-btn {
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(201, 164, 92, 0.65);
  background: rgba(201, 164, 92, 0.2);
  color: #FFF8E6;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
}

.footer-btn-ghost {
  background: transparent;
  border-color: rgba(248, 244, 234, 0.35);
  color: #ECE7D8;
}

.footer-credit {
  margin: 30px auto 0;
  padding-top: 16px;
  max-width: 260px;
  border-top: 1px solid rgba(248, 244, 234, 0.16);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: rgba(248, 244, 234, 0.72);
}

.footer-link {
  color: var(--gold-warm);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s;
}

.footer-link:hover {
  color: var(--bg-cream);
}

.footer-link:focus-visible {
  outline: 2px solid var(--gold-deep);
  outline-offset: 2px;
  border-radius: 3px;
}
</style>
