<template>
  <div class="register-container">
    <div class="register-card">
      <h1>Registrar Usuario</h1>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Usuario</label>
          <input v-model="username" type="text" required />
        </div>
        <div class="form-group">
          <label>Contraseña</label>
          <input v-model="password" type="password" required />
        </div>
        <div class="form-group">
          <label>Rol</label>
          <select v-model="role">
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
        <button type="submit" :disabled="loading">{{ loading ? 'Registrando...' : 'Registrar' }}</button>
        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">Usuario registrado exitosamente</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const { requireAdmin } = useAuth()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const role = ref('user')
const error = ref('')
const success = ref(false)
const loading = ref(false)

onMounted(() => {
  try {
    requireAdmin()
  } catch (e) {
    error.value = e.message
    setTimeout(() => router.push('/'), 2000)
  }
})

const handleRegister = async () => {
  error.value = ''
  success.value = false
  loading.value = true
  try {
    await authStore.register(username.value, password.value, role.value)
    success.value = true
    username.value = ''
    password.value = ''
    role.value = 'user'
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f5f5;
}

.register-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

input, select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  width: 100%;
  padding: 0.75rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #dc3545;
  margin-top: 1rem;
}

.success {
  color: #28a745;
  margin-top: 1rem;
}
</style>
