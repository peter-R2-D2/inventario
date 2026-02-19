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
    initializeSampleMovements() {
      if (this.movements.length === 0) {
        const now = new Date()
        const sampleMovements = [
          {
            id: '2001',
            type: 'income',
            amount: 5000.00,
            description: 'Venta de productos del día',
            date: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString()
          },
          {
            id: '2002',
            type: 'expense',
            amount: 1200.00,
            description: 'Compra de mercadería',
            date: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString()
          },
          {
            id: '2003',
            type: 'income',
            amount: 3500.00,
            description: 'Ventas de la mañana',
            date: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString()
          },
          {
            id: '2004',
            type: 'expense',
            amount: 800.00,
            description: 'Pago de servicios (luz, agua)',
            date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: '2005',
            type: 'expense',
            amount: 450.00,
            description: 'Mantenimiento de equipo',
            date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: '2006',
            type: 'income',
            amount: 4200.00,
            description: 'Ventas del fin de semana',
            date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: '2007',
            type: 'expense',
            amount: 2500.00,
            description: 'Compra de inventario',
            date: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString()
          }
        ]
        this.movements = sampleMovements
        storage.save('movements', this.movements)
      }
    },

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
