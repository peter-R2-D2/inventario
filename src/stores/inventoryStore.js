import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'
import { validators } from '@/utils/validators'

export const useInventoryStore = defineStore('inventory', {
  state: () => ({
    products: storage.load('products', []),
    viewMode: storage.load('viewMode', 'grid') // 'grid', 'list', 'compact'
  }),

  getters: {
    allProducts: (state) => state.products,
    lowStockProducts: (state) => state.products.filter(p => p.quantity <= p.minStock),
    lowStockCount: (state) => state.products.filter(p => p.quantity <= p.minStock).length,
    getProductById: (state) => (id) => state.products.find(p => p.id === id)
  },

  actions: {
    setViewMode(mode) {
      this.viewMode = mode
      storage.save('viewMode', mode)
    },

    initializeSampleProducts() {
      if (this.products.length === 0) {
        const sampleProducts = [
          {
            id: '1',
            name: 'Coca-Cola 600ml',
            description: 'Refresco de cola',
            price: 15.50,
            quantity: 50,
            minStock: 10,
            image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
            createdAt: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Sabritas Original',
            description: 'Papas fritas 45g',
            price: 18.00,
            quantity: 30,
            minStock: 15,
            image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400',
            createdAt: new Date().toISOString()
          },
          {
            id: '3',
            name: 'Pan Bimbo Blanco',
            description: 'Pan de caja 680g',
            price: 42.00,
            quantity: 8,
            minStock: 5,
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
            createdAt: new Date().toISOString()
          },
          {
            id: '4',
            name: 'Leche Lala 1L',
            description: 'Leche entera pasteurizada',
            price: 24.50,
            quantity: 3,
            minStock: 10,
            image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
            createdAt: new Date().toISOString()
          },
          {
            id: '5',
            name: 'Huevos San Juan',
            description: 'Caja de 12 huevos',
            price: 38.00,
            quantity: 25,
            minStock: 8,
            image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
            createdAt: new Date().toISOString()
          }
        ]
        this.products = sampleProducts
        storage.save('products', this.products)
      }
    },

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
        image: product.image || null,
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
