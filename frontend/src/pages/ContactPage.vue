<template>
  <q-page class="bg-grey-1 q-pb-xl">
    <!-- Contact Hero -->
    <section class="contact-hero text-white flex flex-center column text-center">
      <div class="container relative-position z-index-1">
        <h1 class="text-h2 text-weight-bold q-mb-md">Get In Touch</h1>
        <p class="text-h5 text-grey-3 max-width-800 q-mx-auto">
          Have a question or need assistance? Our team is here to help you navigate your journey.
        </p>
      </div>
      <div class="hero-overlay"></div>
    </section>

    <div class="container pull-up-card">
      <q-card class="contact-main-card overflow-hidden border-radius-30 shadow-20">
        <div class="row">
          <!-- Contact Info Side -->
          <div class="col-12 col-md-5 bg-primary text-white q-pa-xl column justify-between">
            <div>
              <h2 class="text-h4 text-weight-bold q-mb-xl">Contact Information</h2>

              <div class="contact-info-item row no-wrap items-center q-mb-xl">
                <div class="icon-circle bg-white text-primary q-mr-lg flex flex-center">
                  <q-icon name="phone" size="sm" />
                </div>
                <div>
                  <div class="text-subtitle1 text-weight-bold">Phone Number</div>
                  <div class="text-body1 text-grey-3">+1 (555) 123-4567</div>
                </div>
              </div>

              <div class="contact-info-item row no-wrap items-center q-mb-xl">
                <div class="icon-circle bg-white text-primary q-mr-lg flex flex-center">
                  <q-icon name="email" size="sm" />
                </div>
                <div>
                  <div class="text-subtitle1 text-weight-bold">Email Address</div>
                  <div class="text-body1 text-grey-3">support@personalportal.com</div>
                </div>
              </div>

              <div class="contact-info-item row no-wrap items-center q-mb-xl">
                <div class="icon-circle bg-white text-primary q-mr-lg flex flex-center">
                  <q-icon name="place" size="sm" />
                </div>
                <div>
                  <div class="text-subtitle1 text-weight-bold">Our Location</div>
                  <div class="text-body1 text-grey-3">123 Life Avenue, Productivity Suite 101<br/>San Francisco, CA 94103</div>
                </div>
              </div>
            </div>

            <div class="row q-gutter-md">
              <q-btn round flat icon="facebook" class="bg-white-01" />
              <q-btn round flat icon="token" class="bg-white-01" />
              <q-btn round flat icon="camera_alt" class="bg-white-01" />
            </div>
          </div>

          <!-- Form Side -->
          <div class="col-12 col-md-7 bg-white q-pa-xl">
            <h2 class="text-h4 text-weight-bold q-mb-lg">Send us a Message</h2>
            <p class="text-body1 text-grey-7 q-mb-xl">Fill out the form below and we will get back to you within 24 hours.</p>

            <q-form @submit="onSubmit" class="row q-col-gutter-lg">
              <div class="col-12 col-sm-6">
                <q-input
                  filled
                  v-model="form.firstName"
                  label="First Name"
                  color="primary"
                  :rules="[val => !!val || 'Required']"
                />
              </div>
              <div class="col-12 col-sm-6">
                <q-input
                  filled
                  v-model="form.lastName"
                  label="Last Name"
                  color="primary"
                  :rules="[val => !!val || 'Required']"
                />
              </div>
              <div class="col-12 col-sm-6">
                <q-input
                  filled
                  v-model="form.email"
                  type="email"
                  label="Email Address"
                  color="primary"
                  :rules="[val => !!val || 'Required', val => /.+@.+\..+/.test(val) || 'Invalid email']"
                />
              </div>
              <div class="col-12 col-sm-6">
                <q-input
                  filled
                  v-model="form.subject"
                  label="Subject"
                  color="primary"
                  :rules="[val => !!val || 'Required']"
                />
              </div>
              <div class="col-12">
                <q-input
                  filled
                  type="textarea"
                  v-model="form.message"
                  label="Message"
                  color="primary"
                  rows="5"
                  :rules="[val => !!val || 'Required']"
                />
              </div>
              <div class="col-12">
                <q-btn
                  label="Send Message"
                  type="submit"
                  color="primary"
                  size="lg"
                  unelevated
                  class="full-width border-radius-10 q-mt-md"
                  :loading="submitting"
                />
              </div>
            </q-form>
          </div>
        </div>
      </q-card>
    </div>

    <!-- Map Section (Mock) -->
    <section class="q-mt-xl container">
       <div class="map-mockup bg-grey-3 overflow-hidden border-radius-30 flex flex-center shadow-5">
          <div class="text-center">
            <q-icon name="map" size="100px" color="grey-5" />
            <div class="text-h5 text-grey-6 text-weight-bold q-mt-md">Interactive Map Coming Soon</div>
          </div>
       </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const submitting = ref(false)

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  subject: '',
  message: ''
})

function onSubmit() {
  submitting.value = true
  // Mock API call
  setTimeout(() => {
    submitting.value = false
    $q.notify({
      color: 'positive',
      message: 'Thank you! Your message has been sent.',
      icon: 'check_circle',
      position: 'top'
    })
    // Reset form
    form.value = {
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    }
  }, 1500)
}

defineOptions({
  name: 'ContactPage'
})
</script>

<style lang="scss" scoped>
.contact-hero {
  height: 40vh;
  background: url('https://images.unsplash.com/photo-1534536281715-e28d76689b4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
  position: relative;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.5));
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.pull-up-card {
  margin-top: -100px;
  position: relative;
  z-index: 2;
}

.contact-main-card {
  min-height: 600px;
}

.border-radius-30 {
  border-radius: 30px;
}

.border-radius-10 {
  border-radius: 10px;
}

.icon-circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  flex-shrink: 0;
}

.bg-white-01 {
  background: rgba(255, 255, 255, 0.1);
}

.shadow-20 {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.map-mockup {
  height: 400px;
  border: 1px solid #ddd;
}

.z-index-1 {
  z-index: 1;
}

.max-width-800 {
  max-width: 800px;
}

@media (max-width: $breakpoint-sm-max) {
  .pull-up-card {
    margin-top: -50px;
    padding: 0 15px;
  }
}
</style>
