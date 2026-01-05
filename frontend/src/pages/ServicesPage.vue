<template>
  <q-page class="bg-white">
    <!-- Services Hero -->
    <section class="services-hero text-white flex flex-center column text-center">
      <div class="container relative-position z-index-1">
        <h1 class="text-h2 text-weight-bold q-mb-md animate-fade">Our Expertise</h1>
        <p class="text-h5 text-grey-3 max-width-800 q-mx-auto">
          We provide cutting-edge solutions tailored to your unique personal management needs.
        </p>
      </div>
      <div class="hero-overlay"></div>
    </section>

    <!-- Detailed Services Grid -->
    <section class="q-py-xl bg-white">
      <div class="container">
        <div class="text-center q-mb-xl">
          <div class="text-overline text-primary text-weight-bold tracking-widest q-mb-sm">OUR EXPERTISE</div>
          <h2 class="text-h3 text-weight-bold text-dark">Zenith Mastery</h2>
          <p class="text-subtitle1 text-grey-7 max-width-600 q-mx-auto">Precision-engineered tools to help you manage every aspect of your daily life.</p>
        </div>
        <div class="row q-col-gutter-xl">
          <div v-for="(service, index) in services" :key="index" class="col-12 col-md-4">
            <q-card class="premium-service-card full-height overflow-hidden border-radius-20 shadow-5">
              <div :class="`service-icon-bg bg-${service.color}-1 flex flex-center`">
                <q-icon :name="service.icon" size="64px" :color="service.color" />
              </div>
              <q-card-section class="q-pa-xl">
                <div class="text-h5 text-weight-bold q-mb-md">{{ service.title }}</div>
                <p class="text-body1 text-grey-7 line-height-lg q-mb-lg">
                  {{ service.longDescription }}
                </p>
                <q-list dense class="q-mb-lg">
                  <q-item v-for="(feature, fIndex) in service.features" :key="fIndex" class="q-pa-none min-height-0 q-mb-xs">
                    <q-item-section avatar class="min-width-0 q-pr-sm">
                      <q-icon name="check_circle" color="positive" size="xs" />
                    </q-item-section>
                    <q-item-section class="text-body2 text-grey-8">{{ feature }}</q-item-section>
                  </q-item>
                </q-list>
                <q-btn flat :color="service.color" label="Learn More" icon-right="arrow_forward" class="q-px-none" />
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Process Section -->
    <section class="q-py-xl bg-indigo-1">
      <div class="container">
        <div class="text-center q-mb-xl">
          <h2 class="text-h3 text-weight-bold">How It Works</h2>
          <p class="text-subtitle1 text-grey-7">Three simple steps to mastery</p>
        </div>
        <div class="row q-col-gutter-xl justify-center">
          <div v-for="(step, index) in steps" :key="index" class="col-12 col-md-4 text-center">
            <div class="step-number-wrapper q-mb-lg">
              <div class="step-number text-h4 text-weight-bold text-white bg-primary flex flex-center">
                {{ index + 1 }}
              </div>
              <div v-if="index < steps.length - 1" class="step-connector lt-md"></div>
            </div>
            <h3 class="text-h5 text-weight-bold q-mb-sm">{{ step.title }}</h3>
            <p class="text-body1 text-grey-7">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="q-py-xl">
      <div class="container max-width-800">
        <div class="text-center q-mb-xl">
          <h2 class="text-h3 text-weight-bold">Common Questions</h2>
          <p class="text-subtitle1 text-grey-7">Everything you need to know about our platform</p>
        </div>
        <q-list bordered class="rounded-borders border-radius-20 overflow-hidden shadow-2">
          <q-expansion-item
            v-for="(faq, index) in faqs"
            :key="index"
            group="faq"
            :label="faq.q"
            header-class="text-weight-bold text-h6 q-pa-lg"
            class="bg-white border-bottom-grey"
          >
            <q-card class="bg-grey-1">
              <q-card-section class="q-pa-lg text-body1 text-grey-8 line-height-lg">
                {{ faq.a }}
              </q-card-section>
            </q-card>
          </q-expansion-item>
        </q-list>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="q-py-xl bg-primary text-white text-center">
      <div class="container">
        <h2 class="text-h3 text-weight-bold q-mb-md">Experience the Difference</h2>
        <p class="text-h5 q-mb-xl opacity-8">Unlock the full potential of your personal data management today.</p>
        <q-btn label="Start Your Free Trial" color="white" text-color="primary" size="lg" unelevated rounded class="q-px-xl" to="/register" />
      </div>
    </section>
  </q-page>
</template>

<script setup>
const services = [
  {
    title: 'Financial Management',
    longDescription: 'Take total control over your wallet with precision tracking and insightful analytics that help you save more.',
    icon: 'account_balance_wallet',
    color: 'secondary',
    features: ['Real-time expense logging', 'Budget threshold alerts', 'Categorized spending reports', 'Data export to CSV/PDF']
  },
  {
    title: 'Personal Records',
    longDescription: 'A secure, encrypted vault for your vital information. Keep your profile, documents, and key details organized.',
    icon: 'admin_panel_settings',
    color: 'primary',
    features: ['Encrypted data storage', 'Multi-device sync', 'Profile customization', 'Document attachment (v2)']
  },
  {
    title: 'Smart Insights',
    longDescription: 'Leverage our advanced algorithms to find patterns in your daily life and receive actionable suggestions.',
    icon: 'auto_awesome',
    color: 'accent',
    features: ['AI-powered spending analysis', 'Predictive budgeting', 'Lifestyle pattern detection', 'Priority goal setting']
  }
]

const steps = [
  { title: 'Create Account', desc: 'Sign up in seconds and secure your personal life dashboard with encrypted authentication.' },
  { title: 'Import Data', desc: 'Log your expenses and personal details manually or sync from your existing digital records.' },
  { title: 'Analyze & Grow', desc: 'Use our dashboards to gain insights and make better decisions for your future self.' }
]

const faqs = [
  { q: 'Is my data secure?', a: 'Absolutely. We use industry-standard SSL encryption and never share your personal information with third parties. Your data is stored in a secure cloud environment controlled entirely by you.' },
  { q: 'Can I use it on mobile?', a: 'Yes! The Personal Life Portal is fully responsive and works perfectly on your smartphone, tablet, and desktop browser.' },
  { q: 'Is there a cost involved?', a: 'The basic management portal is free for personal use. We offer premium features for advanced analytics and team collaborations.' },
  { q: 'Can I export my data?', a: 'Yes, you can export your expense reports and personal data anytime in various formats like CSV and PDF from your dashboard.' }
]

defineOptions({
  name: 'ServicesPage'
})
</script>

<style lang="scss" scoped>
.services-hero {
  height: 50vh;
  background: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
  position: relative;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(29, 78, 216, 0.8), rgba(15, 23, 42, 0.8));
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.max-width-800 {
  max-width: 800px;
}

.premium-service-card {
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.1) !important;
  }
}

.service-icon-bg {
  height: 200px;
}

.border-radius-20 {
  border-radius: 20px;
}

.line-height-lg {
  line-height: 1.8;
}

.min-height-0 {
  min-height: unset;
}

.step-number-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
}

.step-number {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  position: relative;
  z-index: 2;
  box-shadow: 0 0 0 10px rgba($primary, 0.1);
}

.step-connector {
  position: absolute;
  top: 40px;
  left: calc(50% + 40px);
  width: calc(100% - 80px);
  height: 2px;
  background: rgba($primary, 0.2);
  z-index: 1;
}

.border-bottom-grey {
  border-bottom: 1px solid #eee;
}

.animate-fade {
  animation: fadeIn 1s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.z-index-1 {
  z-index: 1;
}

.opacity-8 {
  opacity: 0.8;
}
</style>
