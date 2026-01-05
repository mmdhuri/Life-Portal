<template>
  <q-page class="bg-white">
    <!-- Premium Hero Section -->
    <section class="hero-section text-white flex flex-center column text-center">
      <div class="container relative-position z-index-5">
        <div class="position-relative hero-content animate-pop">
          <h1 class="text-h1 text-weight-bolder q-mb-md hero-title">Elevate Your Life</h1>
          <p class="text-h4 q-mb-xl text-grey-3 max-width-800 q-mx-auto hero-subtitle">
            The ultimate all-in-one personal dashboard to master your finances, schedule, and privacy.
          </p>
          <div class="q-gutter-md">
            <q-btn label="Get Started Now" unelevated color="secondary" size="lg" to="/login" icon-right="rocket" class="premium-btn q-px-xl" />
            <q-btn outline label="Explore Features" color="white" size="lg" to="/services" class="premium-btn-outline q-px-xl" />
          </div>
        </div>
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-waves">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="#ffffff" fill-opacity="1" d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,165.3C960,181,1056,171,1152,149.3C1248,128,1344,96,1392,80L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>

    <!-- Refined Features Section -->
    <section class="features-section q-py-xl overflow-hidden">
      <div class="container">
        <div class="text-center q-mb-xl">
          <div class="text-overline text-primary text-weight-bold tracking-widest q-mb-sm">OUR CAPABILITIES</div>
          <h2 class="text-h3 text-weight-bold text-dark">Powerful Features for Modern Living</h2>
          <p class="text-subtitle1 text-grey-7 max-width-600 q-mx-auto">Everything you need to stay organized, productive, and secure in one elegant interface.</p>
        </div>
        <div class="row q-col-gutter-xl justify-center">
          <div v-for="(feature, index) in keyFeatures" :key="index" class="col-12 col-md-4">
            <q-card class="feature-card text-center q-pa-xl shadow-5 border-radius-30 h-100">
              <div :class="`feature-icon-wrapper q-mb-lg bg-${feature.color}-1 text-${feature.color} flex flex-center`">
                <q-icon :name="feature.icon" size="64px" />
              </div>
              <div class="text-h5 text-weight-bold q-mb-md">{{ feature.title }}</div>
              <p class="text-body1 text-grey-7 line-height-lg">{{ feature.desc }}</p>
            </q-card>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us / Trust Section -->
    <section class="q-py-xl bg-grey-1">
      <div class="container">
        <div class="row q-col-gutter-xl items-center">
          <div class="col-12 col-md-6">
            <q-img src="https://images.unsplash.com/photo-1551288049-bbbda536339a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" class="border-radius-30 shadow-20" />
          </div>
          <div class="col-12 col-md-6">
            <h2 class="text-h3 text-weight-bold q-mb-lg">Designed with Your Security in Mind</h2>
            <p class="text-body1 text-grey-8 q-mb-xl line-height-lg">
              We understand that your personal data is sacred. That's why we've built the Personal Life Portal with a security-first architecture, ensuring that only you have access to your most important information.
            </p>
            <div class="row q-col-gutter-lg">
              <div v-for="(item, index) in trustItems" :key="index" class="col-12 col-sm-6">
                <div class="row items-center q-mb-sm">
                  <q-icon name="verified_user" color="positive" size="sm" class="q-mr-sm" />
                  <div class="text-subtitle1 text-weight-bold">{{ item.title }}</div>
                </div>
                <div class="text-body2 text-grey-7">{{ item.desc }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Upcoming Events Slider -->
    <section v-if="events.length > 0" class="events-slider-section q-py-xl bg-indigo-1">
      <div class="container">
        <div class="row items-center q-mb-xl">
          <div>
            <div class="text-overline text-indigo-9 text-weight-bold q-mb-xs">HAPPENING SOON</div>
            <div class="text-h3 text-weight-bold text-indigo-10">Upcoming Events</div>
          </div>
          <q-space />
          <q-btn unelevated color="indigo" label="View All Events" to="/events" icon-right="arrow_forward" size="lg" rounded />
        </div>

        <q-carousel
          v-model="eventSlide"
          transition-prev="scale"
          transition-next="scale"
          swipeable
          animated
          control-color="indigo"
          navigation
          padding
          arrows
          height="500px"
          class="bg-transparent"
        >
          <q-carousel-slide v-for="(event, index) in events.slice(0, 5)" :key="event.id" :name="index" class="column no-wrap flex-center">
            <q-card class="slider-card event-card row items-center no-wrap overflow-hidden shadow-20 cursor-pointer" @click="router.push(`/events/${event.id}`)">
              <div class="col-12 col-md-5 full-height overflow-hidden">
                <q-img :src="event.image || `https://picsum.photos/600/600?random=${event.id}`" class="full-height" />
              </div>
              <div class="col-12 col-md-7 q-pa-xl flex flex-center content-center">
                <div class="full-width">
                  <div class="text-overline text-indigo text-weight-bold">{{ event.category }}</div>
                  <h2 class="text-h4 text-weight-bold q-mt-sm q-mb-md">{{ event.title }}</h2>
                  <div class="row items-center q-gutter-md q-mb-lg">
                    <div class="row items-center text-grey-7">
                      <q-icon name="calendar_today" color="indigo" size="xs" />
                      <span class="q-ml-sm">{{ formatDate(event.date) }}</span>
                    </div>
                    <div class="row items-center text-grey-7">
                      <q-icon name="place" color="indigo" size="xs" />
                      <span class="q-ml-sm">{{ event.location }}</span>
                    </div>
                  </div>
                  <p class="text-body1 text-grey-8">{{ truncate(event.description, 150) }}</p>
                  <q-btn color="indigo" unelevated label="Join Event" icon-right="star" :to="`/events/${event.id}`" class="q-mt-md premium-btn" @click.stop />
                </div>
              </div>
            </q-card>
          </q-carousel-slide>
        </q-carousel>
      </div>
    </section>

    <!-- Latest Blogs Slider -->
    <section v-if="blogs.length > 0" class="blogs-slider-section q-py-xl bg-white">
      <div class="container">
        <div class="row items-center q-mb-xl">
          <div>
            <div class="text-overline text-primary text-weight-bold q-mb-xs">LATEST UPDATES</div>
            <div class="text-h3 text-weight-bold text-dark">Insights & Stories</div>
          </div>
          <q-space />
          <q-btn outline color="primary" label="Read Our Blog" to="/blog" icon-right="arrow_forward" size="lg" rounded />
        </div>

        <q-carousel
          v-model="blogSlide"
          transition-prev="fade"
          transition-next="fade"
          swipeable
          animated
          control-color="primary"
          navigation
          padding
          arrows
          height="500px"
          class="bg-transparent"
        >
          <q-carousel-slide v-for="(blog, index) in blogs.slice(0, 5)" :key="blog.id" :name="index" class="column no-wrap flex-center">
            <q-card class="slider-card blog-card overflow-hidden cursor-pointer shadow-20" @click="router.push(`/blog/${blog.id}`)">
              <div class="row no-wrap full-height items-center">
                <div class="col-12 col-md-5 full-height overflow-hidden">
                  <q-img :src="blog.image || `https://picsum.photos/400/400?random=${blog.id}`" class="full-height" />
                </div>
                <div class="col-12 col-md-7 q-pa-xl flex flex-center content-center">
                  <div class="full-width">
                    <q-chip color="primary" text-white outline size="sm">{{ blog.category }}</q-chip>
                    <h3 class="text-h4 q-mt-md q-mb-md text-weight-bold">{{ blog.title }}</h3>
                    <p class="text-body1 text-grey-7">{{ truncate(blog.content, 180) }}</p>
                    <div class="row items-center q-mt-lg">
                      <q-avatar size="40px">
                        <img src="https://cdn.quasar.dev/img/avatar.png">
                      </q-avatar>
                      <div class="q-ml-md">
                        <div class="text-weight-bold">{{ blog.author }}</div>
                        <div class="text-caption text-grey-6">{{ formatDate(blog.publishedDate) }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </q-card>
          </q-carousel-slide>
        </q-carousel>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="q-py-xl bg-dark text-white text-center relative-position overflow-hidden">
      <div class="container relative-position z-index-1 q-py-xl">
        <h2 class="text-h2 text-weight-bolder q-mb-md">Ready to master your life?</h2>
        <p class="text-h5 q-mb-xl opacity-8 max-width-600 q-mx-auto">Join a community of organized individuals and take the first step towards digital clarity today.</p>
        <q-btn label="Create Your Free Account" color="primary" size="lg" unelevated rounded class="q-px-xl premium-btn h-60" to="/register" />
      </div>
      <div class="cta-decoration-1"></div>
      <div class="cta-decoration-2"></div>
    </section>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogsStore } from 'stores/blogs'
import { useEventsStore } from 'stores/events'
import { date } from 'quasar'

const router = useRouter()
const blogsStore = useBlogsStore()
const eventsStore = useEventsStore()

const blogs = computed(() => blogsStore.blogs)
const events = computed(() => eventsStore.events)

const blogSlide = ref(0)
const eventSlide = ref(0)

const keyFeatures = [
  { title: 'Expense Tracking', desc: 'Securely manage your daily spending with beautiful, intuitive visualizations.', icon: 'account_balance_wallet', color: 'secondary' },
  { title: 'Personal Vault', desc: 'A dedicated space for your vital statistics and personal milestones.', icon: 'person_outline', color: 'primary' },
  { title: 'Goal Setting', desc: 'Set, track, and achieve your life objectives with smart notifications.', icon: 'auto_awesome', color: 'accent' }
]

const trustItems = [
  { title: '256-bit Encryption', desc: 'Your data is protected by the highest standards of digital security.' },
  { title: 'Privacy Guaranteed', desc: 'We never sell your data. Your information is for your eyes only.' },
  { title: 'Cloud Sync', desc: 'Access your life portal from any device, anywhere in the world.' },
  { title: 'User Centric', desc: 'Built by users, for users. Every feature is designed with you in mind.' }
]

onMounted(async () => {
  await Promise.all([
    blogsStore.fetchBlogs(),
    eventsStore.fetchEvents()
  ])
})

function formatDate(val) {
  if (!val) return ''
  return date.formatDate(val, 'MMMM DD, YYYY')
}

function truncate(text, length) {
  if (!text) return ''
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

defineOptions({
  name: 'HomePage'
})
</script>

<style lang="scss" scoped>
.hero-section {
  height: 90vh;
  min-height: 800px;
  background: url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
  position: relative;
  overflow: hidden;
  padding-bottom: 15vh; /* Push centered content upwards */
}

.hero-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.6));
}

.hero-title {
  font-size: clamp(3rem, 10vw, 5rem);
  line-height: 1.1;
  letter-spacing: -2px;
}

.hero-waves {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  line-height: 0;
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  max-width: 1000px;
}

.premium-btn {
  height: 60px;
  font-weight: 700;
  border-radius: 12px;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
}

.premium-btn-outline {
  height: 60px;
  font-weight: 700;
  border-radius: 12px;
  border-width: 2px;
  transition: all 0.3s ease;
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-5px);
  }
}

.feature-card {
  border-radius: 30px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  &:hover {
    transform: translateY(-15px);
    box-shadow: 0 30px 60px rgba(0,0,0,0.1) !important;
  }
}

.feature-icon-wrapper {
  width: 100px;
  height: 100px;
  border-radius: 25px;
  margin: 0 auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.max-width-600 { max-width: 600px; }
.max-width-800 { max-width: 800px; }

.slider-card {
  border-radius: 30px;
  width: 1000px;
  height: 420px;
  max-width: 95%;
  margin: 0 auto;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: $breakpoint-sm-max) {
    flex-direction: column;
    height: auto;
    min-height: 500px;
    width: 100%;

    .col-md-5, .col-md-7 {
      width: 100%;
      height: auto;
    }

    .col-md-5 {
      height: 250px;
    }
  }
}

.tracking-widest { letter-spacing: 0.2em; }
.line-height-lg { line-height: 1.8; }
.border-radius-30 { border-radius: 30px; }
.shadow-20 { box-shadow: 0 20px 50px rgba(0,0,0,0.15); }
.z-index-5 {
  z-index: 5;
}
.opacity-8 { opacity: 0.8; }

.cta-decoration-1 {
  position: absolute;
  top: -100px;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba($primary, 0.2) 0%, transparent 70%);
  border-radius: 50%;
}

.cta-decoration-2 {
  position: absolute;
  bottom: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba($secondary, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.animate-pop {
  animation: pop 0.8s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}

@keyframes pop {
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
</style>
