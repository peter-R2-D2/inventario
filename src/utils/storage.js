export const storage = {
  save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data))
      return true
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded')
      }
      return false
    }
  },

  load(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (e) {
      console.error('Error loading from storage:', e)
      return defaultValue
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key)
      return true
    } catch (e) {
      console.error('Error removing from storage:', e)
      return false
    }
  },

  clear() {
    try {
      localStorage.clear()
      return true
    } catch (e) {
      console.error('Error clearing storage:', e)
      return false
    }
  }
}
