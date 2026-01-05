<template>
  <q-page class="auth-page flex flex-center bg-grey-1">
    <q-card class="auth-card row no-wrap shadow-20">
      <!-- Left side: Visual -->
      <div class="col-12 col-md-6 gt-sm relative-position visual-side">
        <q-img
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          class="full-height"
        />
        <div class="visual-overlay flex flex-center">
          <div class="text-center text-white q-pa-xl">
            <div class="row items-center justify-center q-mb-lg">
              <img src="../assets/life-logo.png" style="height: 60px; filter: brightness(0) invert(1);" />
              <div class="text-h3 text-weight-bolder q-ml-md">Zenith</div>
            </div>
            <h2 class="text-h4 text-weight-bold q-mb-md">Welcome Back</h2>
            <p class="text-subtitle1 opacity-80 max-width-300">
              Continue your journey towards a more organized and fulfilling life.
            </p>
          </div>
        </div>
      </div>

      <!-- Right side: Form -->
      <div class="col-12 col-md-6 flex flex-center q-pa-xl form-side bg-white">
        <div class="full-width max-width-400">
          <div class="q-mb-xl text-center lt-md">
            <img src="../assets/life-logo.png" style="height: 50px;" class="q-mb-md" />
            <h1 class="text-h4 text-weight-bold text-dark">Zenith Life Hub</h1>
          </div>

          <div class="q-mb-lg">
            <h2 class="text-h4 text-weight-bold text-dark q-mb-sm">Login</h2>
            <p class="text-grey-7">Please enter your credentials to access your hub.</p>
          </div>

          <q-form @submit="handleLogin" class="q-gutter-y-lg">
            <q-input
              outlined
              v-model="email"
              label="Email address"
              type="email"
              color="primary"
              bg-color="grey-1"
              lazy-rules
              :rules="[ val => val && val.length > 0 || 'Email is required']"
            >
              <template v-slot:prepend>
                <q-icon name="mail_outline" color="grey-6" />
              </template>
            </q-input>

            <q-input
              outlined
              v-model="password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              color="primary"
              bg-color="grey-1"
              lazy-rules
              :rules="[ val => val && val.length > 0 || 'Password is required']"
            >
              <template v-slot:prepend>
                <q-icon name="lock_outline" color="grey-6" />
              </template>
              <template v-slot:append>
                <q-icon
                  :name="showPassword ? 'visibility' : 'visibility_off'"
                  class="cursor-pointer"
                  @click="showPassword = !showPassword"
                />
              </template>
            </q-input>

            <div class="row items-center justify-between q-mt-sm">
              <q-checkbox v-model="rememberMe" label="Remember me" color="primary" dense class="text-grey-7" />
              <q-btn flat no-caps label="Forgot Password?" color="primary" dense />
            </div>

            <div class="q-pt-md">
              <q-btn
                label="Sign In"
                type="submit"
                color="primary"
                unelevated
                class="full-width premium-btn"
                size="lg"
                :loading="loading"
              />
            </div>

            <div class="text-center q-pt-lg">
              <span class="text-grey-7">Don't have an account?</span>
              <q-btn flat no-caps label="Create an Account" color="primary" to="/register" class="q-ml-xs text-weight-bold" />
            </div>

            <q-separator label="OR" class="q-my-lg" />

            <div class="row q-gutter-md justify-center">
              <q-btn outline color="grey-4" text-color="dark" icon="google" class="social-btn" />
              <q-btn outline color="grey-4" text-color="dark" icon="apple" class="social-btn" />
            </div>
          </q-form>
        </div>
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from 'stores/auth'

const $q = useQuasar()
const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const loading = ref(false)

async function handleLogin () {
  loading.value = true
  try {
    await authStore.login({ email: email.value, password: password.value })
    $q.notify({
      color: 'positive',
      icon: 'check_circle',
      message: 'Welcome back to Zenith Life Hub!',
      position: 'top'
    })
    router.push({ path: '/admin/dashboard' })
  } catch (error) {
    $q.notify({
      color: 'negative',
      icon: 'error',
      message: error.message || 'Invalid Credentials',
      position: 'top'
    })
  } finally {
    loading.value = false
  }
}

defineOptions({
  name: 'LoginPage'
})
</script>

<style lang="scss" scoped>
.auth-page {
  min-height: 100vh;
  background: #f8fafc;
}

.auth-card {
  width: 100%;
  max-width: 1100px;
  min-height: 700px;
  border-radius: 30px;
  overflow: hidden;
  margin: 20px;

  @media (max-width: $breakpoint-sm-max) {
    max-width: 500px;
  }
}

.visual-side {
  height: 700px;
}

.visual-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, rgba($primary, 0.9), rgba($primary, 0.7));
}

.max-width-300 {
  max-width: 300px;
  margin: 0 auto;
}

.max-width-400 {
  max-width: 400px;
}

.form-side {
  @media (max-width: $breakpoint-sm-max) {
    padding: 40px 20px;
  }
}

.premium-btn {
  height: 56px;
  border-radius: 12px;
  font-weight: 700;
  text-transform: none;
  font-size: 1.1rem;
}

.social-btn {
  width: 60px;
  height: 60px;
  border-radius: 12px;
}

.opacity-80 {
  opacity: 0.8;
}

.line-height-lg {
  line-height: 1.8;
}

.shadow-20 {
  box-shadow: 0 20px 50px rgba(0,0,0,0.1);
}
</style>
