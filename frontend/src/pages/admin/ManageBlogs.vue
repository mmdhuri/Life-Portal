<template>
  <q-page padding>
    <div class="row q-col-gutter-lg">
      <div class="col-12">
        <div class="row items-center q-mb-md">
          <h1 class="text-h4 text-weight-bold">Manage Blogs</h1>
          <q-space />
          <q-btn color="primary" icon="add" label="New Blog Post" @click="showDialog = true; editMode = false; resetForm()" />
        </div>
      </div>

      <div class="col-12">
        <q-card>
          <q-table
            :rows="blogs"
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
                <q-btn flat round color="primary" icon="edit" size="sm" @click="editBlog(props.row)" />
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
          <div class="text-h6">{{ editMode ? 'Edit Blog Post' : 'Create Blog Post' }}</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-form @submit="onSubmit" class="q-gutter-md">
            <q-input filled v-model="form.title" label="Title" :rules="[val => !!val || 'Required']" />
            <q-input filled v-model="form.category" label="Category" :rules="[val => !!val || 'Required']" />
            <q-input filled v-model="form.author" label="Author" />
            <q-input filled v-model="form.image" label="Image URL" hint="Leave empty for default" />
            <q-input
              filled
              v-model="form.content"
              type="textarea"
              label="Content"
              :rules="[val => !!val || 'Required']"
              rows="10"
            />

            <div class="row justify-end q-gutter-sm">
              <q-btn label="Cancel" flat v-close-popup />
              <q-btn :label="editMode ? 'Update' : 'Create'" type="submit" color="primary" :loading="submitting" />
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
import { useBlogsStore } from 'stores/blogs'

const $q = useQuasar()
const blogsStore = useBlogsStore()

const blogs = computed(() => blogsStore.blogs)
const loading = ref(false)
const showDialog = ref(false)
const editMode = ref(false)
const submitting = ref(false)
const currentId = ref(null)

const form = ref({
  title: '',
  content: '',
  author: 'Admin',
  image: '',
  category: 'General'
})

const columns = [
  { name: 'image', label: 'Image', field: 'image', align: 'left' },
  { name: 'title', label: 'Title', field: 'title', align: 'left', sortable: true },
  { name: 'category', label: 'Category', field: 'category', align: 'left', sortable: true },
  { name: 'author', label: 'Author', field: 'author', align: 'left' },
  { name: 'publishedDate', label: 'Date', field: 'publishedDate', align: 'left', sortable: true, format: val => new Date(val).toLocaleDateString() },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'right' }
]

async function loadBlogs() {
  loading.value = true
  try {
    await blogsStore.fetchBlogs()
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.value = {
    title: '',
    content: '',
    author: 'Admin',
    image: '',
    category: 'General'
  }
}

function editBlog(blog) {
  editMode.value = true
  currentId.value = blog.id
  form.value = { ...blog }
  showDialog.value = true
}

async function onSubmit() {
  submitting.value = true
  try {
    if (editMode.value) {
      await blogsStore.updateBlog(currentId.value, form.value)
      $q.notify({ color: 'positive', message: 'Blog updated successfully' })
    } else {
      await blogsStore.addBlog(form.value)
      $q.notify({ color: 'positive', message: 'Blog created successfully' })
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
    message: 'Are you sure you want to delete this blog post?',
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await blogsStore.deleteBlog(id)
      $q.notify({ color: 'positive', message: 'Blog deleted' })
    } catch (error) {
      $q.notify({ color: 'negative', message: error })
    }
  })
}

onMounted(loadBlogs)
</script>
