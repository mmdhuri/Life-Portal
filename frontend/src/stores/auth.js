import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useAuthStore = defineStore('auth', {
  state: () => {
    let user = null
    try {
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        user = JSON.parse(storedUser)
      }
    } catch (e) {
      console.warn('Invalid user data in localStorage, clearing.', e)
      localStorage.removeItem('user')
    }

    return {
      user,
      token: localStorage.getItem('token') || null,
      isAuthenticated: !!localStorage.getItem('token')
    }
  },

  getters: {
    isAdmin: (state) => state.user?.isAdmin || false
  },

  actions: {
    async register (userData) {
      try {
        await api.post('/auth/register', userData)
        return true
      } catch (error) {
        throw error.response?.data?.message || 'Registration failed'
      }
    },

    async login (credentials) {
      try {
        const response = await api.post('/auth/login', credentials)

        this.token = response.data.token
        this.user = response.data.user
        this.isAuthenticated = true

        localStorage.setItem('token', this.token)
        localStorage.setItem('user', JSON.stringify(this.user))

        return true
      } catch (error) {
        throw error.response?.data?.message || 'Login failed'
      }
    },

    logout () {
      this.token = null
      this.user = null
      this.isAuthenticated = false

      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})
