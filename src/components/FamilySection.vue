<template>
  <section class="rv family-section">
    <p class="family-eyebrow">With the blessings of our families</p>
    <h2 class="family-heading">Two families becoming one</h2>

    <div class="family-card">
      <div class="person-block">
        <span class="role-badge role-groom">The Groom</span>
        <p class="person-name">Ajith Abraham</p>
        <p class="person-details">
          S/o Late Abraham Philip &amp; Mrs. Jessy Abraham<br />
          Nirappil House, Piravom<br />
          Ernakulam, Kerala 686664
        </p>
      </div>

      <div class="union-divider" aria-hidden="true">
        <span class="union-line"></span>
        <span class="union-ampersand">&amp;</span>
        <span class="union-line"></span>
      </div>

      <div class="person-block">
        <span class="role-badge role-bride">The Bride</span>
        <p class="person-name">Tincy Thomas</p>
        <p class="person-details">
          D/o Mr. Thomas &amp; Mrs. Gigi Thomas<br />
          Thannichuvattil House, Kaipuzha<br />
          Kottayam, Kerala 686602
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.family-section {
  padding: 10px 22px 54px;
  text-align: center;
}

.family-eyebrow {
  margin: 0 0 6px;
  font-size: 11px;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--ink-sage);
  font-weight: 600;
}

.family-heading {
  margin: 0 0 20px;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 32px;
  color: var(--ink-forest);
}

.family-card {
  padding: 28px 22px;
  border-radius: 22px;
  border: 1px solid rgba(166, 124, 55, 0.35);
  background: linear-gradient(180deg, #EEF2E8 0%, #FFFDF7 52%, #FAF1F3 100%);
  box-shadow: 0 12px 28px rgba(47, 62, 44, 0.07);
}

.person-block {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.role-badge {
  display: inline-block;
  margin-bottom: 8px;
  padding: 3px 12px;
  border-radius: 999px;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-weight: 600;
}

.role-groom {
  background: rgba(47, 62, 44, 0.1);
  color: var(--ink-forest);
}

.role-bride {
  background: rgba(122, 43, 83, 0.1);
  color: var(--plum-berry);
}

.person-name {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  font-size: 29px;
  color: var(--ink-forest);
}

.person-details {
  margin: 8px 0 0;
  font-size: 14.5px;
  line-height: 1.72;
  color: #33432F;
}

.union-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 22px auto;
  max-width: 180px;
}

.union-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-warm), transparent);
}

.union-ampersand {
  font-family: 'Great Vibes', cursive;
  font-size: 32px;
  line-height: 1;
  color: var(--gold-deep);
}
</style>
