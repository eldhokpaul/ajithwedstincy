<template>
  <section id="events" class="events-section">
    <h2 class="rv events-heading">The celebrations</h2>
    <article v-for="ev in events" :key="ev.name" class="unf event-card">
      <p class="event-day">{{ ev.day }}</p>
      <h3 class="event-title">{{ ev.name }}</h3>
      <p class="event-time">{{ ev.time }}</p>
      <p class="event-venue">{{ ev.venue }}</p>
      <div class="event-actions">
        <a
          class="btn action-btn action-btn-outline"
          :href="ev.calendarHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          Save to calendar
        </a>
        <a
          class="btn action-btn action-btn-solid"
          :href="ev.mapHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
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

const events = [
  {
    day: 'Saturday · 9 January 2027',
    name: 'Wedding ceremony',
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
    day: 'Saturday · 9 January 2027',
    name: 'Wedding reception',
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
  padding: 16px 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.events-heading {
  margin: 0;
  text-align: center;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 500;
  font-size: 36px;
}

.event-card {
  padding: 28px 24px;
  border-radius: 20px;
  background: #FFFDF6;
  border: 1px solid #D9D2BC;
  border-top: 5px solid #C9A45C;
  box-shadow: 0 8px 24px rgba(47, 62, 44, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.event-day {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #7A5A1E;
  font-weight: 600;
}

.event-title {
  margin: 0;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  font-size: 32px;
}

.event-time {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.event-venue {
  margin: 0;
  font-size: 14px;
  color: #3F5139;
}

.event-actions {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.action-btn {
  min-height: 46px;
  padding: 0 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1.5px solid #2F3E2C;
  font-size: 14px;
  font-weight: 600;
}

.action-btn-outline {
  color: #2F3E2C;
}

.action-btn-solid {
  background: #2F3E2C;
  color: #F8F4EA;
}
</style>
