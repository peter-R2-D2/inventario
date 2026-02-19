import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/authStore'
import { useInventoryStore } from './stores/inventoryStore'
import { useSalesStore } from './stores/salesStore'
import { useMovementsStore } from './stores/movementsStore'
import { useThemeStore } from './stores/themeStore'
import './assets/theme.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Inicializar tema
const themeStore = useThemeStore()
themeStore.initialize()

// Inicializar authStore
const authStore = useAuthStore()
authStore.initialize()

// Inicializar datos de ejemplo
const inventoryStore = useInventoryStore()
inventoryStore.initializeSampleProducts()

const salesStore = useSalesStore()
salesStore.initializeSampleSales()

const movementsStore = useMovementsStore()
movementsStore.initializeSampleMovements()

app.mount('#app')
