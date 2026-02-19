export const validators = {
  required(value) {
    return value !== null && value !== undefined && value !== ''
  },

  email(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value)
  },

  positiveNumber(value) {
    return !isNaN(value) && Number(value) > 0
  },

  nonNegativeNumber(value) {
    return !isNaN(value) && Number(value) >= 0
  },

  minLength(value, min) {
    return value && value.length >= min
  },

  maxLength(value, max) {
    return value && value.length <= max
  },

  inRange(value, min, max) {
    const num = Number(value)
    return !isNaN(num) && num >= min && num <= max
  }
}
