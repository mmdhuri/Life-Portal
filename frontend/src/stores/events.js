import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useEventsStore = defineStore('events', {
  state: () => ({
    events: []
  }),

  actions: {
    async fetchEvents() {
      try {
        const response = await api.get('/events')
        this.events = response.data
      } catch (error) {
        console.error('Error fetching events:', error)
        throw error
      }
    },

    async addEvent(event) {
      try {
        const response = await api.post('/events', event)
        this.events.unshift(response.data)
      } catch (error) {
        console.error('Error adding event:', error)
        throw error
      }
    },

    async updateEvent(id, event) {
        try {
          const response = await api.put(`/events/${id}`, event)
          const index = this.events.findIndex(e => e.id === id)
          if (index !== -1) {
            this.events[index] = response.data
          }
        } catch (error) {
          console.error('Error updating event:', error)
          throw error
        }
      },

    async deleteEvent(id) {
      try {
        await api.delete(`/events/${id}`)
        this.events = this.events.filter(e => e.id !== id)
      } catch (error) {
        console.error('Error deleting event:', error)
        throw error
      }
    }
  }
})
