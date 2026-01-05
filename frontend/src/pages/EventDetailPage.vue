<template>
  <q-page v-if="event" class="bg-grey-1">
    <!-- Hero Header -->
    <section class="event-detail-hero text-white relative-position">
      <q-img :src="event.image || `https://picsum.photos/1200/600?random=${event.id}`" class="full-height full-width" />
      <div class="hero-overlay flex flex-center items-end q-pb-xl">
        <div class="container q-pa-xl z-index-1">
          <q-chip color="indigo" text-white class="q-mb-md">{{ event.category }}</q-chip>
          <h1 class="text-h2 text-weight-bolder q-mb-md animate-pop">{{ event.title }}</h1>
          <div class="row q-gutter-xl text-subtitle1">
            <div class="row items-center">
              <q-icon name="calendar_today" size="sm" class="q-mr-md" />
              {{ formatDate(event.date) }} at {{ event.time }}
            </div>
            <div class="row items-center">
              <q-icon name="place" size="sm" class="q-mr-md" />
              {{ event.location }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Details Content -->
    <div class="container q-py-xl q-mt-lg">
      <div class="row q-col-gutter-xl">
        <!-- Main Info -->
        <div class="col-12 col-md-8">
          <q-card class="q-pa-xl border-radius-30 shadow-5 bg-white">
            <h2 class="text-h4 text-weight-bold q-mb-lg">About the Event</h2>
            <div class="text-body1 text-grey-8 line-height-lg q-mb-xl">
              {{ event.description }}
            </div>

            <q-separator q-my-xl />

            <h3 class="text-h5 text-weight-bold q-mb-md">What to expect</h3>
            <div class="row q-col-gutter-md">
              <div class="col-12 col-sm-6 row items-start">
                <q-icon name="check_circle" color="positive" size="sm" class="q-mr-sm q-mt-xs" />
                <div class="col">
                  <div class="text-weight-bold">Networking</div>
                  <div class="text-body2 text-grey-7">Connect with like-minded individuals in our community.</div>
                </div>
              </div>
              <div class="col-12 col-sm-6 row items-start">
                <q-icon name="check_circle" color="positive" size="sm" class="q-mr-sm q-mt-xs" />
                <div class="col">
                  <div class="text-weight-bold">Insights</div>
                  <div class="text-body2 text-grey-7">Gain valuable knowledge from our expert speakers.</div>
                </div>
              </div>
            </div>
          </q-card>
        </div>

        <!-- Sidebar / Ticket Card -->
        <div class="col-12 col-md-4">
          <q-card class="sticky-top q-pa-lg text-center border-radius-30 shadow-20 bg-indigo-10 text-white">
            <div class="text-h6 q-mb-md">Join this event</div>
            <div class="text-h3 text-weight-bolder q-mb-md">Free</div>
            <p class="opacity-8 q-mb-xl">Secure your spot today and stay organized with us.</p>
            <q-btn color="indigo" text-color="white" label="Register Now" size="lg" class="full-width q-py-md text-weight-bold" rounded unelevated />

            <div class="q-mt-xl text-left q-px-md">
              <div class="row items-center q-mb-md">
                <q-icon name="share" class="q-mr-sm" /> share event
              </div>
              <div class="row items-center">
                <q-icon name="notification_add" class="q-mr-sm" /> add to calendar
              </div>
            </div>
          </q-card>

          <div class="q-mt-xl text-center">
            <q-btn flat color="indigo-10" icon="arrow_back" label="Back to Events" to="/events" rounded />
          </div>
        </div>
      </div>
    </div>
  </q-page>
  <q-page v-else class="flex flex-center">
    <q-spinner-cube color="indigo" size="40px" />
  </q-page>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useEventsStore } from 'stores/events'
import { date } from 'quasar'

const route = useRoute()
const eventsStore = useEventsStore()
const event = computed(() => eventsStore.events.find(e => e.id === parseInt(route.params.id)))

onMounted(async () => {
  if (eventsStore.events.length === 0) {
    await eventsStore.fetchEvents()
  }
})

function formatDate(val) {
  if (!val) return ''
  return date.formatDate(val, 'dddd, MMMM DD, YYYY')
}

defineOptions({
  name: 'EventDetailPage'
})
</script>

<style lang="scss" scoped>
.event-detail-hero {
  height: 50vh;
  min-height: 400px;
}

.hero-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(rgba(15, 23, 42, 0) 0%, rgba(15, 23, 42, 0.8) 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.border-radius-30 {
  border-radius: 30px;
}

.line-height-lg {
  line-height: 1.8;
}

.sticky-top {
  position: sticky;
  top: 100px;
}

.animate-pop {
  animation: pop 0.8s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}

@keyframes pop {
  0% { transform: scale(0.9); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.z-index-1 {
  z-index: 1;
}

.opacity-8 {
  opacity: 0.8;
}
</style>
