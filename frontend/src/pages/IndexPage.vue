<template>
  <q-page class="flex flex-center">
    <div class="text-center">
      <h2 class="">Admin Dashboard</h2>
      <p class="q-mt-md">Welcome, {{ user?.name || 'Admin' }}!</p>
      <div class="q-gutter-md q-mt-lg">
        <q-btn label="Manage Personal Details" color="primary" to="/admin/personal" />
        <q-btn label="Manage Expenses" color="secondary" to="/admin/expenses" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
defineOptions({
  name: 'IndexPage'
})
import { computed } from 'vue'
import { useAuthStore } from 'stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)
</script>

<style scoped>

</style>
