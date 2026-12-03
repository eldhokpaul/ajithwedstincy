<template>
  <footer class="footer-section">
    <p class="footer-tagline">With love &amp; blessings</p>
    <p class="footer-names">Ajith &amp; Tincy</p>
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

<style scoped>
.footer-section {
  padding: 40px 24px 56px;
  background: #2F3E2C;
  color: #F8F4EA;
  text-align: center;
}

.footer-tagline {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 26px;
}

.footer-names {
  margin: 6px 0 0;
  font-family: 'Great Vibes', cursive;
  font-size: 56px;
  line-height: 1.1;
}

.footer-credit {
  margin: 28px auto 0;
  padding-top: 16px;
  max-width: 260px;
  border-top: 1px solid rgba(248, 244, 234, 0.16);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: rgba(248, 244, 234, 0.72);
}

.footer-link {
  color: #C9A45C;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s;
}

.footer-link:hover {
  color: #F8F4EA;
}

.footer-link:focus-visible {
  outline: 2px solid #A67C37;
  outline-offset: 2px;
  border-radius: 3px;
}
</style>
