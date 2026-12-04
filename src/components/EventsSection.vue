<template>
  <section id="events" class="events-section">
    <div class="rv events-header">
      <p class="events-eyebrow">Saturday · 9 January 2027</p>
      <h2 class="events-heading">The celebrations</h2>
    </div>

    <!-- Sweet mini day-flow timeline -->
    <div class="rv day-timeline" aria-label="Wedding day schedule overview">
      <div v-for="stop in timeline" :key="stop.time" class="timeline-step">
        <span class="timeline-dot" aria-hidden="true"></span>
        <span class="timeline-time">{{ stop.time }}</span>
        <span class="timeline-label">{{ stop.label }}</span>
      </div>
    </div>

    <article
      v-for="ev in events"
      :key="ev.name"
      class="unf event-card"
      :class="ev.variantClass"
    >
      <div class="event-top-row">
        <span class="event-pill">{{ ev.badge }}</span>
        <span class="event-icon" aria-hidden="true">
          <svg v-if="ev.icon === 'rings'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <circle cx="9.5" cy="13.5" r="5" />
            <circle cx="15" cy="13.5" r="5" />
            <path d="M12 4l1.4 2.2L16 7l-2.6.8L12 10l-1.4-2.2L8 7l2.6-.8Z" fill="currentColor" stroke="none" />
          </svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 21s-7-4.5-7-9.8A4.2 4.2 0 0112 8.4a4.2 4.2 0 017 2.8C19 16.5 12 21 12 21z" />
            <path d="M5 4l.8 1.6L7.5 6.4l-1.7.8L5 8.8l-.8-1.6-1.7-.8 1.7-.8Z" fill="currentColor" stroke="none" />
            <path d="M19 3l.7 1.3 1.3.7-1.3.7-.7 1.3-.7-1.3L17 5l1.3-.7Z" fill="currentColor" stroke="none" />
          </svg>
        </span>
      </div>

      <p class="event-day">{{ ev.day }}</p>
      <h3 class="event-title">{{ ev.name }}</h3>
      <p class="event-mood">{{ ev.mood }}</p>

      <div class="event-meta">
        <p class="event-time">{{ ev.time }}</p>
        <p class="event-venue">{{ ev.venue }}</p>
      </div>

      <div class="event-actions">
        <a
          class="btn action-btn action-btn-outline"
          :href="ev.calendarHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span>Save to calendar</span>
        </a>
        <a
          class="btn action-btn action-btn-solid"
          :href="ev.mapHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
            <circle cx="12" cy="11" r="2.2" />
          </svg>
          <span>Google Maps</span>
        </a>
      </div>
    </article>
  </section>
</template>

<script setup>
const church = 'Holy Kings Knanaya Church, Piravom, Ernakulam, Kerala'
const hall = 'Holy Kings Parish Hall, Piravom, Ernakulam, Kerala'

const buildGoogleCalendarUrl = (title, startIso, endIso, venue) =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent(title) +
  '&dates=' +
  startIso +
  '/' +
  endIso +
  '&location=' +
  encodeURIComponent(venue)

const buildMapsUrl = (query) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)

const timeline = [
  { time: '10:00 AM', label: 'Sacred Vows' },
  { time: '11:30 AM', label: 'Portraits' },
  { time: '12:30 PM', label: 'Wedding Feast' },
]

const events = [
  {
    variantClass: 'card-ceremony',
    icon: 'rings',
    badge: 'Morning Blessing',
    day: 'Saturday · 9 January 2027',
    name: 'Wedding ceremony',
    mood: 'Holy Matrimony, sacred vows & blessings',
    time: '10:00 AM',
    venue: 'Holy Kings Knanaya Church, Piravom',
    calendarHref: buildGoogleCalendarUrl(
      'Wedding — Ajith Abraham & Tincy Thomas',
      '20270109T043000Z',
      '20270109T063000Z',
      church
    ),
    mapHref: buildMapsUrl(church),
  },
  {
    variantClass: 'card-reception',
    icon: 'toast',
    badge: 'Afternoon Feast',
    day: 'Saturday · 9 January 2027',
    name: 'Wedding reception',
    mood: 'Warm hospitality, lunch & joyful celebration',
    time: '12:30 PM',
    venue: 'Holy Kings Parish Hall, Piravom',
    calendarHref: buildGoogleCalendarUrl(
      'Reception — Ajith Abraham & Tincy Thomas',
      '20270109T070000Z',
      '20270109T090000Z',
      hall
    ),
    mapHref: buildMapsUrl(hall),
  },
]
</script>

<style scoped>
.events-section {
  padding: 20px 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.events-header {
  text-align: center;
}

.events-eyebrow {
  margin: 0 0 6px;
  font-size: 11px;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--ink-sage);
  font-weight: 600;
}

.events-heading {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 36px;
  color: var(--ink-forest);
}

.day-timeline {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 14px 10px;
  border-radius: 16px;
  background: rgba(255, 253, 246, 0.85);
  border: 1px dashed rgba(166, 124, 55, 0.45);
}

.day-timeline::before {
  content: '';
  position: absolute;
  left: 18%;
  right: 18%;
  top: 21px;
  height: 1px;
  background: linear-gradient(90deg, rgba(166, 124, 55, 0.25), rgba(217, 107, 138, 0.45), rgba(166, 124, 55, 0.25));
}

.timeline-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 3px;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #FFFDF6;
  border: 2.5px solid var(--gold-deep);
  margin-bottom: 3px;
  z-index: 1;
}

.timeline-step:nth-child(2) .timeline-dot {
  border-color: var(--rose-sweet);
}

.timeline-step:nth-child(3) .timeline-dot {
  border-color: var(--plum-berry);
}

.timeline-time {
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-forest);
}

.timeline-label {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 15px;
  color: var(--ink-sage);
}

.event-card {
  padding: 24px 22px;
  border-radius: 22px;
  box-shadow: 0 10px 26px rgba(47, 62, 44, 0.08);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.card-ceremony {
  background: linear-gradient(170deg, #FFFDF7 0%, #F7F2E4 100%);
  border: 1px solid #DDD3B8;
  border-top: 5px solid var(--gold-warm);
}

.card-reception {
  background: linear-gradient(170deg, #FFFDFB 0%, #FAF0F3 100%);
  border: 1px solid #E8CFD6;
  border-top: 5px solid var(--plum-berry);
}

.event-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.event-pill {
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 10.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 600;
}

.card-ceremony .event-pill {
  background: rgba(201, 164, 92, 0.18);
  color: #7A5A1E;
}

.card-reception .event-pill {
  background: rgba(122, 43, 83, 0.12);
  color: var(--plum-berry);
}

.event-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.card-ceremony .event-icon {
  color: var(--gold-deep);
}

.card-reception .event-icon {
  color: var(--plum-berry);
}

.event-day {
  margin: 2px 0 0;
  font-size: 11.5px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #7A5A1E;
  font-weight: 600;
}

.card-reception .event-day {
  color: #843A5D;
}

.event-title {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  font-size: 32px;
  line-height: 1.1;
  color: var(--ink-forest);
}

.event-mood {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 17px;
  color: var(--ink-sage);
}

.event-meta {
  margin-top: 6px;
  padding-top: 10px;
  border-top: 1px solid rgba(47, 62, 44, 0.1);
}

.event-time {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ink-forest);
}

.event-venue {
  margin: 3px 0 0;
  font-size: 14px;
  color: #3F5139;
}

.event-actions {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.action-btn {
  min-height: 44px;
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 999px;
  border: 1.5px solid var(--ink-forest);
  font-size: 13.5px;
  font-weight: 600;
}

.action-btn-outline {
  color: var(--ink-forest);
  background: rgba(255, 253, 246, 0.7);
}

.action-btn-solid {
  background: var(--ink-forest);
  color: var(--bg-cream);
}

.card-reception .action-btn-outline {
  border-color: var(--plum-berry);
  color: var(--plum-berry);
}

.card-reception .action-btn-solid {
  background: var(--plum-berry);
  border-color: var(--plum-berry);
  color: #FFFDF8;
}
</style>
