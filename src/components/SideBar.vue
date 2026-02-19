<template>
  <div v-if="authStore.isAuthenticated" class="sidebar">
    <div class="sidebar-header">
      <h2>Sistema POS</h2>
      <p>{{ authStore.currentUser?.username }}</p>
    </div>

    <nav class="sidebar-nav">
      <router-link to="/" class="nav-item" :class="{ active: $route.path === '/' }">
        📊 Dashboard
      </router-link>
      <router-link to="/inventory" class="nav-item" :class="{ active: $route.path === '/inventory' }">
        📦 Inventario
      </router-link>
      <router-link to="/pos" class="nav-item" :class="{ active: $route.path === '/pos' }">
        💰 Punto de Venta
      </router-link>
      <router-link to="/movements" class="nav-item" :class="{ active: $route.path === '/movements' }">
        💵 Movimientos
      </router-link>
      <router-link to="/reports" class="nav-item" :class="{ active: $route.path === '/reports' }">
        📈 Reportes
      </router-link>
      <router-link v-if="authStore.isAdmin" to="/register" class="nav-item" :class="{ active: $route.path === '/register' }">
        👤 Registrar Usuario
      </router-link>
    </nav>

    <button @click="handleLogout" class="logout-btn">
      🚪 Cerrar Sesión
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  height: 100vh;
  background: #2c3e50;
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.sidebar-header h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
}

.sidebar-header p {
  margin: 0;
  color: #95a5a6;
  font-size: 0.9rem;
}

.sidebar-nav {
  flex: 1;
  padding: 1rem 0;
}

.nav-item {
  display: block;
  padding: 1rem 1.5rem;
  color: white;
  text-decoration: none;
  transition: background 0.2s;
}

.nav-item:hover {
  background: rgba(255,255,255,0.1);
}

.nav-item.active {
  background: #3498db;
  border-left: 4px solid #2980b9;
}

.logout-btn {
  margin: 1rem;
  padding: 0.75rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

.logout-btn:hover {
  background: #c0392b;
}
</style>
