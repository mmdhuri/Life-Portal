<template>
  <q-page v-if="post" class="bg-white">
    <!-- Hero Section -->
    <section class="blog-detail-hero relative-position">
      <q-img :src="post.image || `https://picsum.photos/1200/600?random=${post.id}`" class="full-height full-width" />
      <div class="hero-overlay flex flex-center">
        <div class="container text-center text-white q-pa-md">
          <q-chip color="primary" text-white outline class="q-mb-md">{{ post.category }}</q-chip>
          <h1 class="text-h2 text-weight-bolder q-mb-md animate-fade">{{ post.title }}</h1>
          <div class="row q-gutter-md justify-center items-center text-subtitle1 opacity-8">
            <div class="row items-center">
              <q-icon name="person" size="xs" class="q-mr-xs" />
              {{ post.author }}
            </div>
            <div class="row items-center">
              <q-icon name="calendar_today" size="xs" class="q-mr-xs" />
              {{ formatDate(post.publishedDate) }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Content Section -->
    <section class="q-py-xl">
      <div class="container container-narrow">
        <div class="blog-content text-body1 text-grey-9 line-height-xl q-mb-xl">
          {{ post.content }}
          <!-- For a real blog, this would be v-html or Markdown rendered content -->
        </div>

        <q-separator q-my-xl />

        <!-- Author Bio (Mock) -->
        <div class="row items-center q-pa-lg bg-grey-1 border-radius-20">
          <q-avatar size="80px" class="q-mr-xl">
            <img src="https://cdn.quasar.dev/img/avatar.png">
          </q-avatar>
          <div class="col">
            <div class="text-h6 text-weight-bold">About {{ post.author }}</div>
            <p class="text-grey-7 q-mt-sm">
              {{ post.author }} is a regular contributor to our portal, focusing on personal productivity and lifestyle organizational strategies.
            </p>
            <div class="row q-gutter-sm">
              <q-btn flat round dense icon="facebook" color="grey-7" />
              <q-btn flat round dense icon="token" color="grey-7" />
              <q-btn flat round dense icon="mail" color="grey-7" />
            </div>
          </div>
        </div>

        <div class="q-mt-xl text-center">
          <q-btn outline color="primary" icon="arrow_back" label="Back to Blog" to="/blog" size="lg" rounded />
        </div>
      </div>
    </section>
  </q-page>
  <q-page v-else class="flex flex-center">
    <q-spinner-dots color="primary" size="40px" />
  </q-page>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogsStore } from 'stores/blogs'
import { date } from 'quasar'

const route = useRoute()
const blogsStore = useBlogsStore()
const post = computed(() => blogsStore.blogs.find(b => b.id === parseInt(route.params.id)))

onMounted(async () => {
  if (blogsStore.blogs.length === 0) {
    await blogsStore.fetchBlogs()
  }
})

function formatDate(val) {
  if (!val) return ''
  return date.formatDate(val, 'MMMM DD, YYYY')
}

defineOptions({
  name: 'BlogDetailPage'
})
</script>

<style lang="scss" scoped>
.blog-detail-hero {
  height: 60vh;
  min-height: 400px;
}

.hero-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4));
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.container-narrow {
  max-width: 800px;
}

.line-height-xl {
  line-height: 2.2;
}

.border-radius-20 {
  border-radius: 20px;
}

.animate-fade {
  animation: fadeIn 1s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.opacity-8 {
  opacity: 0.8;
}

.blog-content {
  white-space: pre-wrap;
}
</style>
