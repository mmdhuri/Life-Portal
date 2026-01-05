import { defineStore } from 'pinia';

export const usePersonalStore = defineStore('personal', {
  state: () => ({
    details: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 555 0123',
      address: '123 Quasar Street',
      city: 'Vue City',
      bio: 'Software Engineer and Quasar enthusiast.',
    }
  }),
  actions: {
    updateDetails(newDetails) {
      this.details = { ...newDetails };
    }
  },
  persist: true // Optional: requires pinia-plugin-persistedstate if configured, but good to have structure
});
