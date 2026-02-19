import { defineStore } from 'pinia'
import bcrypt from 'bcryptjs'
import { storage } from '@/utils/storage'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: sessionStorage.getItem('currentUser') ? JSON.parse(sessionStorage.getItem('currentUser')) : null,
    users: storage.load('users', [])
  }),

  getters: {
    isAuthenticated: (state) => !!state.currentUser,
    isAdmin: (state) => state.currentUser?.role === 'admin',
    canRegisterUsers: (state) => state.currentUser?.role === 'admin',
    allUsers: (state) => state.users.map(u => ({ id: u.id, username: u.username, name: u.name, role: u.role }))
  },

  actions: {
    async hashPassword(password) {
      return await bcrypt.hash(password, 10)
    },

    async verifyPassword(password, hash) {
      return await bcrypt.compare(password, hash)
    },

    async login(username, password) {
      const user = this.users.find(u => u.username === username)
      if (!user) {
        throw new Error('Usuario no encontrado')
      }

      const valid = await this.verifyPassword(password, user.password)
      if (!valid) {
        throw new Error('Contraseña incorrecta')
      }

      this.currentUser = { id: user.id, username: user.username, name: user.name, role: user.role }
      sessionStorage.setItem('currentUser', JSON.stringify(this.currentUser))
      return this.currentUser
    },

    logout() {
      this.currentUser = null
      sessionStorage.removeItem('currentUser')
    },

    async register(username, password, name, role = 'user') {
      if (!this.isAdmin) {
        throw new Error('Solo administradores pueden registrar usuarios')
      }

      if (this.users.find(u => u.username === username)) {
        throw new Error('El usuario ya existe')
      }

      const hashedPassword = await this.hashPassword(password)
      const newUser = {
        id: Date.now().toString(),
        username,
        name,
        password: hashedPassword,
        role
      }

      this.users.push(newUser)
      storage.save('users', this.users)
      return newUser
    },

    async updateUser(id, updates) {
      if (!this.isAdmin) {
        throw new Error('Solo administradores pueden actualizar usuarios')
      }

      const index = this.users.findIndex(u => u.id === id)
      if (index === -1) {
        throw new Error('Usuario no encontrado')
      }

      if (updates.password) {
        updates.password = await this.hashPassword(updates.password)
      }

      this.users[index] = { ...this.users[index], ...updates }
      storage.save('users', this.users)
      return this.users[index]
    },

    deleteUser(id) {
      if (!this.isAdmin) {
        throw new Error('Solo administradores pueden eliminar usuarios')
      }

      if (this.currentUser.id === id) {
        throw new Error('No puedes eliminar tu propio usuario')
      }

      const index = this.users.findIndex(u => u.id === id)
      if (index === -1) {
        throw new Error('Usuario no encontrado')
      }

      this.users.splice(index, 1)
      storage.save('users', this.users)
    },

    async initialize() {
      if (this.users.length === 0) {
        const adminPassword = await this.hashPassword('admin123')
        this.users = [{
          id: '1',
          username: 'admin',
          name: 'Administrador',
          password: adminPassword,
          role: 'admin'
        }]
        storage.save('users', this.users)
      }
    }
  }
})
