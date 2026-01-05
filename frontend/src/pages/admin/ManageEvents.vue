<template>
  <q-page padding>
    <div class="row q-col-gutter-lg">
      <div class="col-12">
        <div class="row items-center q-mb-md">
          <h1 class="text-h4 text-weight-bold">Manage Events</h1>
          <q-space />
          <q-btn color="indigo" icon="add" label="New Event" @click="showDialog = true; editMode = false; resetForm()" />
        </div>
      </div>

      <div class="col-12">
        <q-card>
          <q-table
            :rows="events"
            :columns="columns"
            row-key="id"
            :loading="loading"
            flat
            bordered
          >
            <template v-slot:body-cell-image="props">
              <q-td :props="props">
                <q-img :src="props.value || 'https://picsum.photos/100/100'" style="width: 50px; height: 50px" class="rounded-borders" />
              </q-td>
            </template>

            <template v-slot:body-cell-actions="props">
              <q-td :props="props" class="q-gutter-sm">
                <q-btn flat round color="indigo" icon="edit" size="sm" @click="editEvent(props.row)" />
                <q-btn flat round color="negative" icon="delete" size="sm" @click="confirmDelete(props.row.id)" />
              </q-td>
            </template>
          </q-table>
        </q-card>
      </div>
    </div>

    <!-- Add/Edit Dialog -->
    <q-dialog v-model="showDialog" persistent max-width="800px">
      <q-card style="min-width: 600px">
        <q-card-section class="row items-center">
          <div class="text-h6">{{ editMode ? 'Edit Event' : 'Create Event' }}</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-form @submit="onSubmit" class="q-gutter-md">
            <q-input filled v-model="form.title" label="Event Title" :rules="[val => !!val || 'Required']" />
            <div class="row q-col-gutter-md">
              <q-input filled v-model="form.date" type="date" label="Date" class="col-6" :rules="[val => !!val || 'Required']" stack-label />
              <q-input filled v-model="form.time" type="time" label="Time" class="col-6" :rules="[val => !!val || 'Required']" stack-label />
            </div>
            <q-input filled v-model="form.location" label="Location" :rules="[val => !!val || 'Required']" />
            <q-input filled v-model="form.category" label="Category" :rules="[val => !!val || 'Required']" />
            <q-input filled v-model="form.image" label="Image URL" hint="Leave empty for default" />
            <q-input
              filled
              v-model="form.description"
              type="textarea"
              label="Description"
              :rules="[val => !!val || 'Required']"
              rows="5"
            />

            <div class="row justify-end q-gutter-sm">
              <q-btn label="Cancel" flat v-close-popup />
              <q-btn :label="editMode ? 'Update' : 'Create'" type="submit" color="indigo" :loading="submitting" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useQuasar } from 'quasar'
import { useEventsStore } from 'stores/events'

const $q = useQuasar()
const eventsStore = useEventsStore()

const events = computed(() => eventsStore.events)
const loading = ref(false)
const showDialog = ref(false)
const editMode = ref(false)
const submitting = ref(false)
const currentId = ref(null)

const form = ref({
  title: '',
  description: '',
  location: '',
  date: '',
  time: '',
  image: '',
  category: 'General'
})

const columns = [
  { name: 'image', label: 'Image', field: 'image', align: 'left' },
  { name: 'title', label: 'Title', field: 'title', align: 'left', sortable: true },
  { name: 'date', label: 'Date', field: 'date', align: 'left', sortable: true },
  { name: 'time', label: 'Time', field: 'time', align: 'left' },
  { name: 'location', label: 'Location', field: 'location', align: 'left', sortable: true },
  { name: 'category', label: 'Category', field: 'category', align: 'left' },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'right' }
]

async function loadEvents() {
  loading.value = true
  try {
    await eventsStore.fetchEvents()
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.value = {
    title: '',
    description: '',
    location: '',
    date: '',
    time: '',
    image: '',
    category: 'General'
  }
}

function editEvent(event) {
  editMode.value = true
  currentId.value = event.id
  form.value = { ...event }
  showDialog.value = true
}

async function onSubmit() {
  submitting.value = true
  try {
    if (editMode.value) {
      await eventsStore.updateEvent(currentId.value, form.value)
      $q.notify({ color: 'positive', message: 'Event updated successfully' })
    } else {
      await eventsStore.addEvent(form.value)
      $q.notify({ color: 'positive', message: 'Event created successfully' })
    }
    showDialog.value = false
    resetForm()
  } catch (error) {
    $q.notify({ color: 'negative', message: error })
  } finally {
    submitting.value = false
  }
}

function confirmDelete(id) {
  $q.dialog({
    title: 'Confirm Delete',
    message: 'Are you sure you want to delete this event?',
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await eventsStore.deleteEvent(id)
      $q.notify({ color: 'positive', message: 'Event deleted' })
    } catch (error) {
      $q.notify({ color: 'negative', message: error })
    }
  })
}

onMounted(loadEvents)
</script>
