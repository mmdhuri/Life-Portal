<template>
  <q-layout view="hHh lpR fff ">
    <q-header elevated class="bg-white text-dark ">
      <div class="container">
        <q-toolbar>
          <q-btn flat no-caps no-wrap class="q-ml-sm" to="/">
            <q-avatar size="32px">
              <img src="../assets/life-logo.png">
            </q-avatar>
            <q-toolbar-title shrink class="text-weight-bold">
              Zenith Life Hub
            </q-toolbar-title>
          </q-btn>
          <q-space />
          <div class="q-gutter-md gt-sm">
            <q-btn flat label="Home" to="/" />
            <q-btn flat label="About" to="/about" />
            <q-btn flat label="Services" to="/services" />
            <q-btn flat label="Blog" to="/blog" />
            <q-btn flat label="Events" to="/events" />
            <q-btn flat label="Contact" to="/contact" />
            <q-btn unelevated color="secondary" label="Login" to="/login" class="q-ml-md" />
          </div>
          <q-btn flat dense round icon="menu" class="lt-md" @click="toggleRightDrawer" />
        </q-toolbar>
      </div>
    </q-header>

    <q-drawer v-model="rightDrawerOpen" side="right" behavior="mobile" bordered>
      <q-list padding>
        <q-item clickable v-ripple to="/">
          <q-item-section avatar><q-icon name="home" /></q-item-section>
          <q-item-section>Home</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/about">
          <q-item-section avatar><q-icon name="info" /></q-item-section>
          <q-item-section>About</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/services">
          <q-item-section avatar><q-icon name="design_services" /></q-item-section>
          <q-item-section>Services</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/blog">
          <q-item-section avatar><q-icon name="article" /></q-item-section>
          <q-item-section>Blog</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/events">
          <q-item-section avatar><q-icon name="event" /></q-item-section>
          <q-item-section>Events</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/contact">
          <q-item-section avatar><q-icon name="contact_support" /></q-item-section>
          <q-item-section>Contact</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/login" class="text-primary">
          <q-item-section avatar><q-icon name="login" /></q-item-section>
          <q-item-section>Login</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="footer-bg text-white q-pt-xl q-pb-lg">
      <div class="container">
        <div class="row q-col-gutter-xl">
          <!-- About Column -->
          <div class="col-12 col-md-4">
            <div class="row items-center q-mb-md">
              <img src="../assets/life-logo.png" style="height: 40px; margin-right: 15px;">
              <div class="text-h5 text-weight-bold">Zenith Life Hub</div>
            </div>
            <p class="text-grey-5 q-mb-lg line-height-lg">
              The premium destination for managing your personal life. Stay organized, track expenses, and never miss an event with our all-in-one hub.
            </p>
            <div class="row q-gutter-md q-mt-md">
              <q-btn flat round dense icon="facebook" class="social-icon" />
              <q-btn flat round dense icon="token" class="social-icon" />
              <q-btn flat round dense icon="camera_alt" class="social-icon" />
              <q-btn flat round dense icon="mail" class="social-icon" />
            </div>
          </div>

          <!-- Quick Links -->
          <div class="col-12 col-sm-6 col-md-2">
            <div class="text-subtitle1 text-weight-bold q-mb-lg border-bottom-primary q-pb-xs display-inline-block">Company</div>
            <q-list dense dark class="bg-transparent q-pa-none">
              <q-item clickable v-ripple to="/" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">Home</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/about" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">About Us</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/services" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">Services</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/contact" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">Contact</q-item-section>
              </q-item>
            </q-list>
          </div>

          <!-- Resources -->
          <div class="col-12 col-sm-6 col-md-2">
            <div class="text-subtitle1 text-weight-bold q-mb-lg border-bottom-primary q-pb-xs display-inline-block">Resources</div>
            <q-list dense dark class="bg-transparent q-pa-none">
              <q-item clickable v-ripple to="/blog" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">Latest Blog</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/events" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">Upcoming Events</q-item-section>
              </q-item>
              <q-item clickable v-ripple to="/login" class="q-pa-none q-mb-sm min-height-0">
                <q-item-section class="text-grey-4 hover-text-white transition-03">Admin Dashboard</q-item-section>
              </q-item>
            </q-list>
          </div>

          <!-- Contact info -->
          <div class="col-12 col-md-4">
            <div class="text-subtitle1 text-weight-bold q-mb-lg border-bottom-primary q-pb-xs display-inline-block">Get In Touch</div>
            <div class="text-grey-4 q-mb-md row no-wrap items-start">
              <q-icon name="place" size="xs" color="primary" class="q-mr-sm q-mt-xs" />
              <span>123 Life Avenue, Productivity Suite 101<br/>San Francisco, CA 94103</span>
            </div>
            <div class="text-grey-4 q-mb-sm row items-center">
              <q-icon name="phone" size="xs" color="primary" class="q-mr-sm" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div class="text-grey-4 q-mb-lg row items-center">
              <q-icon name="email" size="xs" color="primary" class="q-mr-sm" />
              <span>contact@personalportal.com</span>
            </div>
            <q-input dark filled dense v-model="subscribeEmail" label="Subscribe to newsletter" class="newsletter-input">
              <template v-slot:append>
                <q-btn round dense flat icon="send" color="primary" @click="subscribe" />
              </template>
            </q-input>
          </div>
        </div>

        <q-separator dark class="q-my-xl opacity-2" />

        <div class="row items-center justify-between text-caption text-grey-5 font-roboto">
          <div>&copy; {{ new Date().getFullYear() }} Personal Life Portal. All rights reserved.</div>
          <div class="row q-gutter-md">
            <span class="cursor-pointer hover-text-white transition-03">Privacy Policy</span>
            <span class="cursor-pointer hover-text-white transition-03">Terms of Service</span>
            <span class="cursor-pointer hover-text-white transition-03">Cookie Policy</span>
          </div>
        </div>
      </div>
    </q-footer>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const rightDrawerOpen = ref(false)
const subscribeEmail = ref('')

function toggleRightDrawer() {
  rightDrawerOpen.value = !rightDrawerOpen.value
}

function subscribe() {
  if (subscribeEmail.value) {
    // Basic validation could be added here
    console.log('Subscribed with:', subscribeEmail.value)
    subscribeEmail.value = ''
    // notify here if needed
  }
}
</script>

<style lang="scss" scoped>
.glass-header {
  background: rgba(25, 118, 210, 0.85) !important;
  backdrop-filter: blur(10px);
}

.footer-bg {
  background: linear-gradient(135deg, #1a1a1a 0%, #2c3e50 100%);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.filter-white {
  filter: brightness(0) invert(1);
}

.social-icon {
  background: rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  &:hover {
    background: var(--q-primary);
    transform: translateY(-3px);
  }
}

.border-bottom-primary {
  border-bottom: 2px solid var(--q-primary);
}

.hover-text-white:hover {
  color: white !important;
}

.transition-03 {
  transition: all 0.3s ease;
}

.opacity-2 {
  opacity: 0.1;
}

.min-height-0 {
  min-height: unset;
}

.line-height-lg {
  line-height: 1.8;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.newsletter-input {
  border-radius: 8px;
  overflow: hidden;
}
</style>
