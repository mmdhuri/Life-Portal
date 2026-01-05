<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-secondary">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>
          Zenith Life Hub Admin
        </q-toolbar-title>

        <div>v0.0.1</div>
        <q-btn flat round dense icon="logout" @click="handleLogout" title="Logout" />
      </q-toolbar>
    </q-header>

    <q-drawer class="bg-dark text-white" v-model="leftDrawerOpen" show-if-above>
      <q-list>
        <q-item-label header> Menu </q-item-label>

        <q-item clickable to="/admin/dashboard" exact>
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Dashboard</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/admin/personal">
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Personal Details</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/admin/expenses">
          <q-item-section avatar>
            <q-icon name="attach_money" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Expenses</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/admin/blogs">
          <q-item-section avatar>
            <q-icon name="article" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Manage Blogs</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable to="/admin/events">
          <q-item-section avatar>
            <q-icon name="event" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Manage Events</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>
<style lang="scss" scoped>

  .q-item.q-router-link--active{
    color: white;
    background-color: #6c6c6c;
  }
</style>
