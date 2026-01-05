<template>
  <q-page class="bg-white">
    <!-- Hero Section -->
    <section class="about-hero text-white flex flex-center column text-center">
      <div class="position-relative hero-content text-center animate-fade">
        <h1 class="text-h2 text-weight-bolder q-mb-md title-main">Empowering Lives Through Organization</h1>
        <p class="text-h5 q-mb-xl opacity-8 max-width-800 q-mx-auto">Zenith Life Hub is your central nervous system for modern digital living.</p>
      </div>
      <div class="hero-overlay"></div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="q-py-xl bg-grey-1">
      <div class="container">
        <div class="row q-col-gutter-xl items-center">
          <div class="col-12 col-md-6">
            <q-img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              class="rounded-30 shadow-20"
              style="height: 450px"
            />
          </div>
          <div class="col-12 col-md-6">
            <div class="q-mb-xl">
              <div class="text-overline text-primary text-weight-bold">OUR MISSION</div>
              <h2 class="text-h4 text-weight-bold q-mt-sm">We're on a mission to simplify complexity</h2>
              <p class="text-body1 text-grey-7 q-mt-md line-height-lg">
                At Personal Life Portal, we believe that technology should serve humanity by making daily tasks effortless. Our mission is to provide an intuitive, secure, and powerful dashboard that helps you manage your finances, schedule, and personal information in one place.
              </p>
            </div>
            <div>
              <div class="text-overline text-secondary text-weight-bold">OUR VISION</div>
              <h2 class="text-h4 text-weight-bold q-mt-sm">The ultimate companion for your life's journey</h2>
              <p class="text-body1 text-grey-7 q-mt-md line-height-lg">
                We envision a world where everyone has the tools they need to stay focused on what truly matters. We aim to be the most trusted personal management platform globally, known for our focus on privacy and user-centric design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="q-py-xl bg-primary text-white">
      <div class="container">
        <div class="row q-col-gutter-xl text-center">
          <div v-for="(stat, index) in stats" :key="index" class="col-6 col-md-3">
            <div class="text-h3 text-weight-bold">{{ stat.value }}</div>
            <div class="text-subtitle1 text-grey-4">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values Section -->
    <section class="q-py-xl">
      <div class="container">
        <div class="text-center q-mb-xl">
          <h2 class="text-h3 text-weight-bold">Our Core Values</h2>
          <p class="text-subtitle1 text-grey-7">Principles that guide everything we do</p>
        </div>
        <div class="row q-col-gutter-lg">
          <div v-for="(value, index) in coreValues" :key="index" class="col-12 col-sm-6 col-md-3">
            <q-card class="value-card full-height q-pa-lg text-center shadow-2 border-radius-20">
              <q-icon :name="value.icon" size="64px" :color="value.color" class="q-mb-md" />
              <div class="text-h6 text-weight-bold">{{ value.title }}</div>
              <p class="text-body2 text-grey-7 q-mt-sm">{{ value.desc }}</p>
            </q-card>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="q-py-xl bg-grey-1">
      <div class="container">
        <div class="text-center q-mb-xl">
          <h2 class="text-h3 text-weight-bold">The Brains Behind Portal</h2>
          <p class="text-subtitle1 text-grey-7">Meet the dedicated team working to improve your experience</p>
        </div>
        <div class="row q-col-gutter-xl">
          <div v-for="(member, index) in team" :key="index" class="col-12 col-sm-6 col-md-4">
            <div class="team-card text-center">
              <div class="team-img-wrapper q-mb-md">
                <q-img :src="member.image" class="team-img shadow-10" />
                <div class="team-socials flex flex-center q-gutter-sm">
                  <q-btn round flat dense icon="token" color="white" />
                  <q-btn round flat dense icon="facebook" color="white" />
                  <q-btn round flat dense icon="mail" color="white" />
                </div>
              </div>
              <div class="text-h6 text-weight-bold">{{ member.name }}</div>
              <div class="text-subtitle2 text-primary text-weight-medium">{{ member.role }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="q-py-xl text-center">
      <div class="container">
        <div class="cta-banner q-pa-xl bg-secondary shadow-10 text-white border-radius-30">
          <h2 class="text-h3 text-weight-bold q-mb-md">Ready to organize your life?</h2>
          <p class="text-h5 q-mb-xl opacity-8">Join thousands of users who trust Personal Life Portal.</p>
          <q-btn label="Get Started Now" color="white" text-color="secondary" size="lg" to="/register" icon-right="rocket" unelevated />
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
const stats = [
  { label: 'Active Users', value: '50K+' },
  { label: 'Transactions Tracked', value: '1.2M' },
  { label: 'Events Organized', value: '10K' },
  { label: 'Support Rating', value: '4.9/5' }
]

const coreValues = [
  { title: 'Privacy First', desc: 'Your data is encrypted and remains under your total control.', icon: 'security', color: 'primary' },
  { title: 'Simplicity', desc: 'We design for clarity, eliminating friction from your daily workflow.', icon: 'bolt', color: 'secondary' },
  { title: 'Innovation', desc: 'Constantly evolving with machine learning for smarter insights.', icon: 'auto_awesome', color: 'accent' },
  { title: 'Community', desc: 'Built by the people, for the people, based on constant feedback.', icon: 'groups', color: 'positive' }
]

const team = [
  { name: 'John Doe', role: 'Founder & CEO', image: 'https://cdn.quasar.dev/img/avatar1.jpg' },
  { name: 'Sarah Smith', role: 'Head of Engineering', image: 'https://cdn.quasar.dev/img/avatar2.jpg' },
  { name: 'Michael Chen', role: 'UX Director', image: 'https://cdn.quasar.dev/img/avatar3.jpg' }
]

defineOptions({
  name: 'AboutPage'
})
</script>

<style lang="scss" scoped>
.about-hero {
  height: 60vh;
  background: url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
  position: relative;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.4));
}

.max-width-800 {
  max-width: 800px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.rounded-30 {
  border-radius: 30px;
}

.border-radius-20 {
  border-radius: 20px;
}

.border-radius-30 {
  border-radius: 30px;
}

.line-height-lg {
  line-height: 1.8;
}

.value-card {
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
  }
}

.team-img-wrapper {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 50%;

  &:hover .team-socials {
    opacity: 1;
  }
}

.team-img {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
}

.team-socials {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(var(--q-primary), 0.8);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.cta-banner {
  background: linear-gradient(135deg, var(--q-secondary) 0%, var(--q-primary) 100%);
}

.animate-pop {
  animation: pop 0.8s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}

@keyframes pop {
  0% { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.z-index-1 {
  z-index: 1;
}

.opacity-8 {
  opacity: 0.8;
}
</style>
