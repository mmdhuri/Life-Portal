<template>
  <q-page class="q-pa-xl bg-indigo-1">
    <div class="container">
      <div class="row q-col-gutter-xl">
        <!-- Header Section -->
        <div class="col-12 text-center q-mb-xl">
          <h1 class="text-h3 text-weight-bold text-indigo-9">Upcoming Events</h1>
          <p class="text-subtitle1 text-grey-7">Join us and experience life to the fullest</p>
        </div>

        <!-- Event Content -->
        <div v-if="events.length > 0" class="col-12">
          <!-- Next Event Hero -->
          <q-card v-if="nextEvent" class="hero-event-card bg-indigo-10 text-white row no-wrap shadow-10 q-mb-xl cursor-pointer" @click="openEvent(nextEvent.id)">
            <div class="col-12 col-md-5">
              <q-img :src="nextEvent.image || 'https://picsum.photos/600/600?random=1'" class="full-height" />
            </div>
            <div class="col-12 col-md-7 q-pa-xl flex flex-center">
              <div>
                <div class="text-overline text-indigo-3 q-mb-md">NEXT UPCOMING EVENT</div>
                <h2 class="text-h3 text-weight-bolder q-mb-md">{{ nextEvent.title }}</h2>
                <div class="row items-center q-gutter-md q-mb-xl text-subtitle1">
                  <div class="row items-center"><q-icon name="calendar_today" class="q-mr-sm" /> {{ formatDate(nextEvent.date) }}</div>
                  <div class="row items-center"><q-icon name="place" class="q-mr-sm" /> {{ nextEvent.location }}</div>
                </div>
                <q-btn color="white" text-color="indigo-10" label="View Details" size="lg" rounded unelevated />
              </div>
            </div>
          </q-card>

          <!-- Events Grid -->
          <div class="text-h4 text-weight-bold q-mb-xl text-indigo-10">More Events</div>
          <div class="row q-col-gutter-xl">
            <div v-for="event in otherEvents" :key="event.id" class="col-12 col-sm-6">
              <q-card class="event-card-compact bg-white shadow-1 cursor-pointer overflow-hidden h-100" @click="openEvent(event.id)">
                <div class="row no-wrap h-100">
                  <q-card-section class="col-4 q-pa-none">
                    <q-img :src="event.image || `https://picsum.photos/400/400?random=${event.id}`" class="full-height" />
                  </q-card-section>
                  <q-card-section class="col-8 q-pa-lg">
                    <div class="text-caption text-indigo-7 text-weight-bold">{{ formatDate(event.date) }}</div>
                    <div class="text-h6 text-weight-bold q-mt-xs">{{ event.title }}</div>
                    <div class="text-caption text-grey-7 row items-center q-mt-sm">
                      <q-icon name="place" size="xs" class="q-mr-xs" /> {{ event.location }}
                    </div>
                  </q-card-section>
                </div>
              </q-card>
            </div>
          </div>
        </div>

        <!-- No Events State -->
        <div v-else class="col-12 text-center q-pa-xl">
          <q-icon name="event_busy" size="100px" color="indigo-2" />
          <h2 class="text-h4 text-grey-5 q-mt-md">No events scheduled.</h2>
          <p class="text-body1 text-grey-6">Stay tuned for upcoming activities!</p>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEventsStore } from 'stores/events'
import { date } from 'quasar'

const router = useRouter()
const eventsStore = useEventsStore()

const events = computed(() => eventsStore.events)
const nextEvent = computed(() => events.value[0])
const otherEvents = computed(() => events.value.slice(1))

onMounted(async () => {
  await eventsStore.fetchEvents()
})

function openEvent(id) {
  router.push(`/events/${id}`)
}

function formatDate(val) {
  if (!val) return ''
  return date.formatDate(val, 'MMM DD, YYYY')
}
</script>

<style lang="scss" scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.hero-event-card {
  border-radius: 40px;
  overflow: hidden;
}

.event-card-compact {
  border-radius: 20px;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0,0,0,0.1) !important;
  }
}
</style>
