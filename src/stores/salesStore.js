import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'
import { useInventoryStore } from './inventoryStore'

export const useSalesStore = defineStore('sales', {
  state: () => ({
    sales: storage.load('sales', []),
    currentSale: []
  }),

  getters: {
    currentSaleTotal: (state) => {
      return state.currentSale.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    },

    salesByDay: (state) => {
      const today = new Date().toDateString()
      return state.sales.filter(s => new Date(s.date).toDateString() === today)
    },

    salesByWeek: (state) => {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return state.sales.filter(s => new Date(s.date) >= weekAgo)
    },

    salesByMonth: (state) => {
      const monthAgo = new Date()
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      return state.sales.filter(s => new Date(s.date) >= monthAgo)
    },

    totalSalesAmount: (state) => {
      return state.sales.reduce((sum, sale) => sum + sale.total, 0)
    }
  },

  actions: {
    addItemToSale(product, quantity = 1) {
      const inventoryStore = useInventoryStore()
      const inventoryProduct = inventoryStore.getProduct(product.id)

      if (!inventoryProduct) {
        throw new Error('Producto no encontrado')
      }

      if (inventoryProduct.quantity < quantity) {
        throw new Error('Stock insuficiente')
      }

      const existingItem = this.currentSale.find(item => item.productId === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.currentSale.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity
        })
      }
    },

    removeItemFromSale(productId) {
      const index = this.currentSale.findIndex(item => item.productId === productId)
      if (index !== -1) {
        this.currentSale.splice(index, 1)
      }
    },

    updateItemQuantity(productId, quantity) {
      const inventoryStore = useInventoryStore()
      const product = inventoryStore.getProduct(productId)

      if (product.quantity < quantity) {
        throw new Error('Stock insuficiente')
      }

      const item = this.currentSale.find(item => item.productId === productId)
      if (item) {
        item.quantity = quantity
      }
    },

    completeSale(paymentAmount) {
      if (this.currentSale.length === 0) {
        throw new Error('El carrito está vacío')
      }

      const total = this.currentSaleTotal

      if (paymentAmount < total) {
        throw new Error('Monto de pago insuficiente')
      }

      const inventoryStore = useInventoryStore()

      // Validar stock antes de procesar
      for (const item of this.currentSale) {
        const product = inventoryStore.getProduct(item.productId)
        if (product.quantity < item.quantity) {
          throw new Error(`Stock insuficiente para ${item.name}`)
        }
      }

      // Reducir stock
      for (const item of this.currentSale) {
        const product = inventoryStore.getProduct(item.productId)
        inventoryStore.updateStock(item.productId, product.quantity - item.quantity)
      }

      const sale = {
        id: Date.now().toString(),
        items: [...this.currentSale],
        total,
        payment: paymentAmount,
        change: paymentAmount - total,
        date: new Date().toISOString()
      }

      this.sales.push(sale)
      storage.save('sales', this.sales)
      this.currentSale = []

      return sale
    },

    cancelSale() {
      this.currentSale = []
    },

    getSalesByDateRange(startDate, endDate) {
      return this.sales.filter(s => {
        const saleDate = new Date(s.date)
        return saleDate >= startDate && saleDate <= endDate
      })
    }
  }
})
