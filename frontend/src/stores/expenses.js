import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useInternalExpensesStore = defineStore('expenses', {
  state: () => ({
    expenses: []
  }),

  getters: {
    totalExpenses: (state) => state.expenses.reduce((sum, exp) => sum + Number(exp.amount), 0)
  },

  actions: {
    async fetchExpenses () {
      try {
        const response = await api.get('/expenses')
        this.expenses = response.data
      } catch (error) {
        console.error('Error fetching expenses:', error)
        throw error
      }
    },

    async addExpense (expense) {
      try {
        const response = await api.post('/expenses', expense)
        this.expenses.unshift(response.data)
      } catch (error) {
        console.error('Error adding expense:', error)
        throw error
      }
    },

    async deleteExpense (id) {
      try {
        await api.delete(`/expenses/${id}`)
        this.expenses = this.expenses.filter(e => e.id !== id)
      } catch (error) {
        console.error('Error deleting expense:', error)
        throw error
      }
    }
  }
})
