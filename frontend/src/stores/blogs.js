import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useBlogsStore = defineStore('blogs', {
  state: () => ({
    blogs: []
  }),

  actions: {
    async fetchBlogs() {
      try {
        const response = await api.get('/blogs')
        this.blogs = response.data
      } catch (error) {
        console.error('Error fetching blogs:', error)
        throw error
      }
    },

    async addBlog(blog) {
      try {
        const response = await api.post('/blogs', blog)
        this.blogs.unshift(response.data)
      } catch (error) {
        console.error('Error adding blog:', error)
        throw error
      }
    },

    async updateBlog(id, blog) {
        try {
          const response = await api.put(`/blogs/${id}`, blog)
          const index = this.blogs.findIndex(b => b.id === id)
          if (index !== -1) {
            this.blogs[index] = response.data
          }
        } catch (error) {
          console.error('Error updating blog:', error)
          throw error
        }
      },

    async deleteBlog(id) {
      try {
        await api.delete(`/blogs/${id}`)
        this.blogs = this.blogs.filter(b => b.id !== id)
      } catch (error) {
        console.error('Error deleting blog:', error)
        throw error
      }
    }
  }
})
