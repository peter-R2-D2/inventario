import { computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

export function useAuth() {
  const authStore = useAuthStore()
  const router = useRouter()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const currentUser = computed(() => authStore.currentUser)
  const isAdmin = computed(() => authStore.isAdmin)

  const requireAuth = () => {
    if (!authStore.isAuthenticated) {
      router.push('/login')
      return false
    }
    return true
  }

  const requireAdmin = () => {
    if (!authStore.isAdmin) {
      throw new Error('Acceso denegado: se requieren permisos de administrador')
    }
    return true
  }

  return {
    isAuthenticated,
    currentUser,
    isAdmin,
    requireAuth,
    requireAdmin
  }
}
