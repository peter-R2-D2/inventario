import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/authStore'
import { useInventoryStore } from './stores/inventoryStore'
import { useSalesStore } from './stores/salesStore'
import { useMovementsStore } from './stores/movementsStore'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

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
