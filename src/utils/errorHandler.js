export class ValidationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ValidationError'
  }
}

export class AuthError extends Error {
  constructor(message) {
    super(message)
    this.name = 'AuthError'
  }
}

export class BusinessError extends Error {
  constructor(message) {
    super(message)
    this.name = 'BusinessError'
  }
}

export const errorHandler = {
  log(error) {
    console.error(`[${new Date().toISOString()}] ${error.name}: ${error.message}`)
    if (error.stack) {
      console.error(error.stack)
    }
  },

  showToUser(error) {
    const message = error.message || 'Ha ocurrido un error inesperado'
    alert(message)
  },

  handle(error, showToUser = true) {
    this.log(error)
    if (showToUser) {
      this.showToUser(error)
    }
  }
}
