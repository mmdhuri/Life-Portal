<template>
  <q-page class="q-pa-xl bg-grey-1">
    <div class="container">
      <div class="row q-col-gutter-xl">
        <!-- Header Section -->
        <div class="col-12 text-center q-mb-xl">
          <h1 class="text-h3 text-weight-bold text-primary">Latest Stories</h1>
          <p class="text-subtitle1 text-grey-7">Stay updated with our latest thoughts and news</p>
        </div>

        <!-- Blog Content -->
        <div v-if="blogs.length > 0" class="col-12">
          <!-- Featured Post -->
          <q-card v-if="featuredPost" class="featured-card row items-center no-wrap bg-white shadow-2 q-mb-xl cursor-pointer" @click="openPost(featuredPost.id)">
            <div class="col-12 col-md-7 full-height">
              <q-img :src="featuredPost.image || 'https://picsum.photos/800/600?random=1'" class="full-height" />
            </div>
            <div class="col-12 col-md-5 q-pa-xl">
              <q-chip color="primary" text-white outline class="q-mb-md">{{ featuredPost.category }}</q-chip>
              <h2 class="text-h3 text-weight-bold q-mb-md">{{ featuredPost.title }}</h2>
              <p class="text-body1 text-grey-7 q-mb-lg line-height-lg">{{ truncate(featuredPost.content, 200) }}</p>
              <div class="row items-center">
                <q-avatar size="40px" class="q-mr-sm">
                  <img src="https://cdn.quasar.dev/img/avatar.png">
                </q-avatar>
                <div class="text-weight-bold">{{ featuredPost.author }}</div>
                <q-space />
                <q-btn flat color="primary" label="Read More" icon-right="arrow_forward" />
              </div>
            </div>
          </q-card>

          <!-- Blog Grid -->
          <div class="row q-col-gutter-xl">
            <div v-for="post in otherPosts" :key="post.id" class="col-12 col-sm-6 col-md-4">
              <q-card class="blog-card cursor-pointer shadow-1 h-100" @click="openPost(post.id)">
                <q-img :src="post.image || `https://picsum.photos/400/300?random=${post.id}`" :ratio="16/9" />
                <q-card-section class="q-pa-lg">
                  <div class="text-overline text-primary">{{ post.category }}</div>
                  <div class="text-h5 text-weight-bold q-mt-sm q-mb-md post-title">{{ post.title }}</div>
                  <p class="text-grey-7">{{ truncate(post.content, 120) }}</p>
                  <div class="row items-center q-mt-lg">
                    <div class="text-caption text-grey-6">{{ formatDate(post.publishedDate) }}</div>
                    <q-space />
                    <div class="text-caption text-weight-bold">{{ post.author }}</div>
                  </div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>

        <!-- No Blogs State -->
        <div v-else class="col-12 text-center q-pa-xl">
          <q-icon name="article" size="100px" color="grey-4" />
          <h2 class="text-h4 text-grey-5 q-mt-md">No stories yet.</h2>
          <p class="text-body1 text-grey-6">Check back later for exciting updates!</p>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogsStore } from 'stores/blogs'
import { date } from 'quasar'

const router = useRouter()
const blogsStore = useBlogsStore()

const blogs = computed(() => blogsStore.blogs)
const featuredPost = computed(() => blogs.value[0])
const otherPosts = computed(() => blogs.value.slice(1))

onMounted(async () => {
  await blogsStore.fetchBlogs()
})

function formatDate(val) {
  if (!val) return ''
  return date.formatDate(val, 'MMMM DD, YYYY')
}

function truncate(text, length) {
  if (!text) return ''
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

function openPost(id) {
  router.push(`/blog/${id}`)
}
</script>

<style lang="scss" scoped>
.blog-card {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  border-radius: 20px;
  border: none;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  }
}

.featured-card {
  border-radius: 30px;
  overflow: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.post-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-height-lg {
  line-height: 1.8;
}
</style>
