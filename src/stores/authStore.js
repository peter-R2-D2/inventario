import { defineStore } from 'pinia'
import bcrypt from 'bcryptjs'
import { storage } from '@/utils/storage'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: storage.load('currentUser', null),
    users: storage.load('users', [])
  }),

  getters: {
    isAuthenticated: (state) => !!state.currentUser,
    isAdmin: (state) => state.currentUser?.role === 'admin',
    canRegisterUsers: (state) => state.currentUser?.role === 'admin'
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

      this.currentUser = { id: user.id, username: user.username, role: user.role }
      storage.save('currentUser', this.currentUser)
      return this.currentUser
    },

    logout() {
      this.currentUser = null
      storage.remove('currentUser')
    },

    async register(username, password, role = 'user') {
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
        password: hashedPassword,
        role
      }

      this.users.push(newUser)
      storage.save('users', this.users)
      return newUser
    },

    async initialize() {
      if (this.users.length === 0) {
        const adminPassword = await this.hashPassword('admin123')
        this.users = [{
          id: '1',
          username: 'admin',
          password: adminPassword,
          role: 'admin'
        }]
        storage.save('users', this.users)
      }
    }
  }
})
