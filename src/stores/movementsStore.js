import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'
import { validators } from '@/utils/validators'

export const useMovementsStore = defineStore('movements', {
  state: () => ({
    movements: storage.load('movements', [])
  }),

  getters: {
    allMovements: (state) => state.movements,
    
    totalIncome: (state) => {
      return state.movements
        .filter(m => m.type === 'income')
        .reduce((sum, m) => sum + m.amount, 0)
    },

    totalExpenses: (state) => {
      return state.movements
        .filter(m => m.type === 'expense')
        .reduce((sum, m) => sum + m.amount, 0)
    },

    balance: (state) => {
      const income = state.movements
        .filter(m => m.type === 'income')
        .reduce((sum, m) => sum + m.amount, 0)
      const expenses = state.movements
        .filter(m => m.type === 'expense')
        .reduce((sum, m) => sum + m.amount, 0)
      return income - expenses
    },

    movementsByDate: (state) => {
      return [...state.movements].sort((a, b) => new Date(b.date) - new Date(a.date))
    }
  },

  actions: {
    addMovement(movement) {
      if (!validators.required(movement.type)) {
        throw new Error('El tipo es requerido')
      }
      if (!validators.required(movement.description)) {
        throw new Error('La descripción es requerida')
      }
      if (!validators.positiveNumber(movement.amount)) {
        throw new Error('El monto debe ser positivo')
      }

      const newMovement = {
        id: Date.now().toString(),
        type: movement.type,
        amount: Number(movement.amount),
        description: movement.description,
        date: movement.date || new Date().toISOString()
      }

      this.movements.push(newMovement)
      storage.save('movements', this.movements)
      return newMovement
    },

    getMovementsByDateRange(startDate, endDate) {
      return this.movements.filter(m => {
        const movementDate = new Date(m.date)
        return movementDate >= startDate && movementDate <= endDate
      })
    },

    getMovementsByType(type) {
      return this.movements.filter(m => m.type === type)
    }
  }
})
