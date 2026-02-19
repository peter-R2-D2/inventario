import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'
import { validators } from '@/utils/validators'

export const useInventoryStore = defineStore('inventory', {
  state: () => ({
    products: storage.load('products', [])
  }),

  getters: {
    allProducts: (state) => state.products,
    lowStockProducts: (state) => state.products.filter(p => p.quantity <= p.minStock),
    lowStockCount: (state) => state.products.filter(p => p.quantity <= p.minStock).length,
    getProductById: (state) => (id) => state.products.find(p => p.id === id)
  },

  actions: {
    addProduct(product) {
      if (!validators.required(product.name)) {
        throw new Error('El nombre es requerido')
      }
      if (!validators.positiveNumber(product.price)) {
        throw new Error('El precio debe ser positivo')
      }
      if (!validators.nonNegativeNumber(product.quantity)) {
        throw new Error('La cantidad debe ser no negativa')
      }

      const newProduct = {
        id: Date.now().toString(),
        name: product.name,
        description: product.description || '',
        price: Number(product.price),
        quantity: Number(product.quantity),
        minStock: Number(product.minStock) || 5,
        createdAt: new Date().toISOString()
      }

      this.products.push(newProduct)
      storage.save('products', this.products)
      this.checkLowStock()
      return newProduct
    },

    updateProduct(id, updates) {
      const index = this.products.findIndex(p => p.id === id)
      if (index === -1) {
        throw new Error('Producto no encontrado')
      }

      if (updates.price !== undefined && !validators.positiveNumber(updates.price)) {
        throw new Error('El precio debe ser positivo')
      }
      if (updates.quantity !== undefined && !validators.nonNegativeNumber(updates.quantity)) {
        throw new Error('La cantidad debe ser no negativa')
      }

      this.products[index] = { ...this.products[index], ...updates }
      storage.save('products', this.products)
      this.checkLowStock()
      return this.products[index]
    },

    deleteProduct(id) {
      const index = this.products.findIndex(p => p.id === id)
      if (index === -1) {
        throw new Error('Producto no encontrado')
      }

      this.products.splice(index, 1)
      storage.save('products', this.products)
    },

    getProduct(id) {
      return this.products.find(p => p.id === id)
    },

    updateStock(id, quantity) {
      const product = this.getProduct(id)
      if (!product) {
        throw new Error('Producto no encontrado')
      }

      product.quantity = Number(quantity)
      storage.save('products', this.products)
      this.checkLowStock()
    },

    checkLowStock() {
      return this.lowStockProducts
    }
  }
})
