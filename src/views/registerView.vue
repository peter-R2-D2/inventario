<template>
  <Layout>
    <div class="users-view">
      <div class="header">
        <h1>Gestión de Usuarios</h1>
        <button @click="openAddModal" class="btn-add">+ Agregar Usuario</button>
      </div>

      <div class="users-table">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in authStore.allUsers" :key="user.id">
              <td>{{ user.name }}</td>
              <td>{{ user.username }}</td>
              <td>
                <span class="role-badge" :class="user.role">{{ user.role === 'admin' ? 'Administrador' : 'Usuario' }}</span>
              </td>
              <td>
                <button @click="openEditModal(user)" class="btn-edit">Editar</button>
                <button @click="deleteUser(user.id)" class="btn-delete" :disabled="user.id === authStore.currentUser.id">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal -->
      <div v-if="showModal" class="modal" @click.self="closeModal">
        <div class="modal-content">
          <button class="modal-close" @click="closeModal">✕</button>
          <h2>{{ editingUser ? 'Editar Usuario' : 'Agregar Usuario' }}</h2>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label>Nombre completo</label>
              <input v-model="formData.name" required />
            </div>
            <div class="form-group">
              <label>Usuario</label>
              <input v-model="formData.username" required />
            </div>
            <div class="form-group">
              <label>Contraseña</label>
              <input v-model="formData.password" type="password" :placeholder="editingUser ? 'Dejar vacío para mantener' : 'Contraseña'" :required="!editingUser" />
            </div>
            <div class="form-group">
              <label>Rol</label>
              <select v-model="formData.role" required>
                <option value="user">Usuario</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
            <div class="modal-actions">
              <button type="submit" class="btn-submit">{{ editingUser ? 'Actualizar' : 'Agregar' }}</button>
              <button type="button" @click="closeModal" class="btn-cancel">Cancelar</button>
            </div>
          </form>
          <p v-if="error" class="error">{{ error }}</p>
          <p v-if="success" class="success">{{ success }}</p>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useAuthStore } from '@/stores/authStore'
import Layout from '@/components/Layout.vue'

const router = useRouter()
const { requireAdmin } = useAuth()
const authStore = useAuthStore()

const showModal = ref(false)
const formData = ref({
  name: '',
  username: '',
  password: '',
  role: 'user'
})

const editingUser = ref(null)
const error = ref('')
const success = ref('')

onMounted(() => {
  try {
    requireAdmin()
  } catch (e) {
    error.value = e.message
    setTimeout(() => router.push('/'), 2000)
  }
})

const openAddModal = () => {
  editingUser.value = null
  formData.value = { name: '', username: '', password: '', role: 'user' }
  error.value = ''
  success.value = ''
  showModal.value = true
}

const openEditModal = (user) => {
  editingUser.value = user
  formData.value = {
    name: user.name,
    username: user.username,
    password: '',
    role: user.role
  }
  error.value = ''
  success.value = ''
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingUser.value = null
  formData.value = { name: '', username: '', password: '', role: 'user' }
  error.value = ''
  success.value = ''
}

const handleSubmit = async () => {
  error.value = ''
  success.value = ''
  try {
    if (editingUser.value) {
      const updates = {
        name: formData.value.name,
        username: formData.value.username,
        role: formData.value.role
      }
      if (formData.value.password) {
        updates.password = formData.value.password
      }
      await authStore.updateUser(editingUser.value.id, updates)
      success.value = 'Usuario actualizado exitosamente'
    } else {
      await authStore.register(formData.value.username, formData.value.password, formData.value.name, formData.value.role)
      success.value = 'Usuario creado exitosamente'
    }
    setTimeout(() => closeModal(), 1500)
  } catch (e) {
    error.value = e.message
  }
}

const deleteUser = async (id) => {
  if (confirm('¿Estás seguro de eliminar este usuario?')) {
    try {
      authStore.deleteUser(id)
    } catch (e) {
      error.value = e.message
    }
  }
}
</script>

<style scoped>
.users-view {
  padding: 2rem;
}

.users-view h1 {
  color: var(--text-primary);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.btn-add {
  padding: 0.75rem 1.5rem;
  background: var(--success);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
}

.users-table {
  background: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
  color: var(--text-primary);
}

th {
  background: var(--bg-secondary);
  font-weight: bold;
}

tr:hover {
  background: var(--bg-secondary);
}

.role-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
}

.role-badge.admin {
  background: var(--accent);
  color: white;
}

.role-badge.user {
  background: var(--text-secondary);
  color: white;
}

.btn-edit {
  background: var(--accent);
  color: white;
  margin-right: 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-delete {
  background: var(--danger);
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-delete:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-content {
  background: var(--bg-primary);
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-primary);
  padding: 0;
  line-height: 1;
}

.modal-content h2 {
  color: var(--text-primary);
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
  font-weight: 500;
}

input, select {
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  background: var(--bg-primary);
  color: var(--text-primary);
  box-shadow: inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light);
}

input::placeholder {
  color: var(--text-secondary);
}

.modal-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.btn-submit {
  background: var(--success);
  color: white;
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.btn-cancel {
  background: var(--text-secondary);
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.error {
  color: var(--danger);
  margin-top: 1rem;
}

.success {
  color: var(--success);
  margin-top: 1rem;
}

@media (max-width: 768px) {
  .users-view {
    padding: 1rem;
  }

  .header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  table {
    font-size: 0.9rem;
  }

  th, td {
    padding: 0.5rem;
  }

  .modal-content {
    padding: 1.5rem;
  }
}
</style>
