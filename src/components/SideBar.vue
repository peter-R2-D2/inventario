<template>
  <div v-if="authStore.isAuthenticated">
    <button class="menu-toggle" :class="{ hidden: isOpen }" @click="isOpen = true">
      ☰
    </button>
    
    <div class="sidebar" :class="{ open: isOpen }">
      <button class="close-btn" @click="isOpen = false">✕</button>
      
      <div class="sidebar-header">
        <h2>Sistema POS</h2>
        <p>{{ authStore.currentUser?.username }}</p>
        <ThemeSwitcher />
      </div>

      <nav class="sidebar-nav">
        <router-link to="/" class="nav-item" :class="{ active: $route.path === '/' }" @click="closeMobile">
          📊 Dashboard
        </router-link>
        <router-link to="/inventory" class="nav-item" :class="{ active: $route.path === '/inventory' }" @click="closeMobile">
          📦 Inventario
        </router-link>
        <router-link to="/pos" class="nav-item" :class="{ active: $route.path === '/pos' }" @click="closeMobile">
          💰 Punto de Venta
        </router-link>
        <router-link to="/movements" class="nav-item" :class="{ active: $route.path === '/movements' }" @click="closeMobile">
          💵 Movimientos
        </router-link>
        <router-link to="/reports" class="nav-item" :class="{ active: $route.path === '/reports' }" @click="closeMobile">
          📈 Reportes
        </router-link>
        <router-link v-if="authStore.isAdmin" to="/register" class="nav-item" :class="{ active: $route.path === '/register' }" @click="closeMobile">
          👥 Usuarios
        </router-link>
      </nav>

      <button @click="handleLogout" class="logout-btn neu-button danger">
        🚪 Cerrar Sesión
      </button>
    </div>
    
    <div v-if="isOpen" class="overlay" @click="isOpen = false"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import ThemeSwitcher from './ThemeSwitcher.vue'

const router = useRouter()
const authStore = useAuthStore()
const isOpen = ref(false)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
  isOpen.value = false
}

const closeMobile = () => {
  if (window.innerWidth < 768) {
    isOpen.value = false
  }
}
</script>

<style scoped>
.menu-toggle {
  display: none;
}

.close-btn {
  display: none;
}

.sidebar {
  width: 250px;
  height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
  transition: transform 0.3s ease;
  padding: 1rem;
  box-shadow: 4px 0 8px rgba(0,0,0,0.1);
}

.sidebar-header {
  padding: 1rem 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.sidebar-header h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
  color: var(--text-primary);
  font-weight: 600;
}

.sidebar-header p {
  margin: 0 0 0.75rem 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.sidebar-nav {
  flex: 1;
  padding: 0.5rem 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-item {
  display: block;
  padding: 0.75rem 1rem;
  color: var(--text-primary);
  text-decoration: none;
  transition: all 0.2s;
  font-weight: 500;
  border-radius: 8px;
  background: transparent;
}

.nav-item:hover {
  background: var(--bg-secondary);
  box-shadow: 2px 2px 4px var(--shadow-dark), -2px -2px 4px var(--shadow-light);
}

.nav-item.active {
  background: var(--accent);
  color: white;
  box-shadow: inset 2px 2px 4px rgba(0,0,0,0.2);
}

.logout-btn {
  margin: 1rem 0 0 0;
  width: 100%;
}

.overlay {
  display: none;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: block;
    position: fixed;
    top: 1rem;
    right: 1rem;
    z-index: 1001;
    background: var(--bg-primary);
    color: var(--text-primary);
    border: none;
    padding: 0.75rem 1rem;
    border-radius: 8px;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 3px 3px 6px var(--shadow-dark), -3px -3px 6px var(--shadow-light);
    transition: opacity 0.3s ease;
  }

  .menu-toggle.hidden {
    opacity: 0;
    pointer-events: none;
  }

  .close-btn {
    display: block;
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: transparent;
    color: var(--text-primary);
    border: none;
    font-size: 1rem;
    cursor: pointer;
    padding: 0.25rem;
    line-height: 1;
  }

  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    z-index: 999;
  }
}
</style>
