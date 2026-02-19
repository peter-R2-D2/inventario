import { defineStore } from 'pinia'
import { storage } from '@/utils/storage'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: storage.load('theme', 'auto') // 'light', 'dark', 'auto'
  }),

  getters: {
    currentTheme: (state) => {
      if (state.theme === 'auto') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      }
      return state.theme
    }
  },

  actions: {
    setTheme(theme) {
      this.theme = theme
      storage.save('theme', theme)
      this.applyTheme()
    },

    applyTheme() {
      const actualTheme = this.currentTheme
      document.documentElement.setAttribute('data-theme', actualTheme)
    },

    initialize() {
      this.applyTheme()
      
      // Escuchar cambios en preferencia del sistema
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (this.theme === 'auto') {
          this.applyTheme()
        }
      })
    }
  }
})
