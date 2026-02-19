import { createRouter, createWebHistory } from 'vue-router'
import homeView from "@/views/homeView.vue"
import loginView from '@/views/loginView.vue'
import registerView from '@/views/registerView.vue'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      component: loginView,
      meta: { requiresAuth: false }
    },
    {
      path: "/register",
      component: registerView,
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: "/",
      component: homeView,
      meta: { requiresAuth: true }
    },
    {
      path: "/inventory",
      component: () => import('@/views/InventoryView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: "/pos",
      component: () => import('@/views/POSView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: "/movements",
      component: () => import('@/views/MovementsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: "/reports",
      component: () => import('@/views/ReportsView.vue'),
      meta: { requiresAuth: true }
    }
  ],
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next('/')
  } else if (to.path === '/login' && authStore.isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

export default router
