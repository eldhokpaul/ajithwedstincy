<template>
  <div class="invitation-shell" data-label="Wedding invitation">
    <EnvelopeCover v-if="!opened" @open="openInvitation" />

    <div v-else>
      <HeroSection />
      <CountdownSection wedding-date="2027-01-09T10:00:00+05:30" />
      <StorySection />
      <MomentsGallerySection />
      <EventsSection />
      <FamilySection />
      <FooterSection @replay="replayEnvelope" />
      <MusicToggleButton
        :is-playing="isPlaying"
        :label="musicLabel"
        @toggle="toggleMusic"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import EnvelopeCover from './components/EnvelopeCover.vue'
import HeroSection from './components/HeroSection.vue'
import CountdownSection from './components/CountdownSection.vue'
import StorySection from './components/StorySection.vue'
import MomentsGallerySection from './components/MomentsGallerySection.vue'
import EventsSection from './components/EventsSection.vue'
import FamilySection from './components/FamilySection.vue'
import FooterSection from './components/FooterSection.vue'
import MusicToggleButton from './components/MusicToggleButton.vue'
import { useWeddingMusic } from './composables/useWeddingMusic.js'

const opened = ref(false)
const { isPlaying, musicLabel, startMusic, toggleMusic } = useWeddingMusic()

function openInvitation() {
  opened.value = true
  startMusic()
  window.scrollTo({ top: 0, behavior: 'instant' })
}

function replayEnvelope() {
  opened.value = false
  window.scrollTo({ top: 0, behavior: 'instant' })
}
</script>
