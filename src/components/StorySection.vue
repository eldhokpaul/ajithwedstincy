<template>
  <section class="rv story-section">
    <div class="portrait-frame">
      <img
        :src="couplePortraitImg"
        alt="Ajith and Tincy in traditional Kerala attire in front of a marigold and jasmine floral backdrop"
        class="portrait-img"
      />
    </div>
    <p class="story-eyebrow">With joy &amp; gratitude</p>
    <h2 class="story-heading">Two hearts, one beautiful beginning</h2>
    <p class="story-copy">
      With hearts full of gratitude, we invite you to share in the joy of our wedding day. Your
      presence and blessings will mean the world to us as we begin this new chapter together.
    </p>
  </section>
</template>

<script setup>
import couplePortraitImg from '../assets/images/couple-portrait.jpg'
</script>

<style scoped>
.story-section {
  padding: 56px 28px 40px;
  text-align: center;
}

.portrait-frame {
  margin: 0 auto 28px;
  width: 300px;
  max-width: 100%;
  height: 400px;
  padding: 8px;
  box-sizing: border-box;
  border: 1.5px solid #A67C37;
  border-radius: 150px 150px 10px 10px;
  background: #FFFDF6;
  box-shadow: 0 14px 34px rgba(47, 62, 44, 0.18);
}

.portrait-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 24%;
  border-radius: 142px 142px 4px 4px;
}

.story-eyebrow {
  margin: 0 0 12px;
  font-size: 12px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #4F6548;
  font-weight: 600;
}

.story-heading {
  margin: 0 0 18px;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 36px;
  line-height: 1.1;
}

.story-copy {
  margin: 0;
  font-size: 16px;
  line-height: 1.75;
  color: #33432F;
}
</style>
