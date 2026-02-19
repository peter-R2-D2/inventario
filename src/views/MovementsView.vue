<template>
  <Layout>
    <div class="movements-view">
    <h1>Movimientos Financieros</h1>

    <div class="balance-card">
      <h2>Balance Total: ${{ movementsStore.balance.toFixed(2) }}</h2>
      <div class="balance-details">
        <p class="income">Ingresos: ${{ movementsStore.totalIncome.toFixed(2) }}</p>
        <p class="expense">Egresos: ${{ movementsStore.totalExpenses.toFixed(2) }}</p>
      </div>
    </div>

    <div class="add-movement">
      <h2>Registrar Movimiento</h2>
      <form @submit.prevent="handleAddMovement">
        <select v-model="newMovement.type" required>
          <option value="">Seleccionar tipo</option>
          <option value="income">Ingreso</option>
          <option value="expense">Egreso</option>
        </select>
        <input v-model="newMovement.description" placeholder="Descripción" required />
        <input v-model="newMovement.amount" type="number" step="0.01" placeholder="Monto" required />
        <button type="submit">Registrar</button>
      </form>
      <p v-if="error" class="error">{{ error }}</p>
    </div>

    <div class="filters">
      <h3>Filtros</h3>
      <select v-model="filterType">
        <option value="">Todos</option>
        <option value="income">Ingresos</option>
        <option value="expense">Egresos</option>
      </select>
      <input v-model="filterStartDate" type="date" />
      <input v-model="filterEndDate" type="date" />
    </div>

    <div class="movements-list">
      <MovementRow
        v-for="movement in filteredMovements"
        :key="movement.id"
        :movement="movement"
      />
    </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMovementsStore } from '@/stores/movementsStore'
import Layout from '@/components/Layout.vue'
import MovementRow from '@/components/MovementRow.vue'

const movementsStore = useMovementsStore()

const newMovement = ref({
  type: '',
  description: '',
  amount: ''
})

const error = ref('')
const filterType = ref('')
const filterStartDate = ref('')
const filterEndDate = ref('')

const handleAddMovement = () => {
  error.value = ''
  try {
    movementsStore.addMovement(newMovement.value)
    newMovement.value = { type: '', description: '', amount: '' }
  } catch (e) {
    error.value = e.message
  }
}

const filteredMovements = computed(() => {
  let movements = movementsStore.movementsByDate

  if (filterType.value) {
    movements = movements.filter(m => m.type === filterType.value)
  }

  if (filterStartDate.value && filterEndDate.value) {
    const start = new Date(filterStartDate.value)
    const end = new Date(filterEndDate.value)
    movements = movements.filter(m => {
      const date = new Date(m.date)
      return date >= start && date <= end
    })
  }

  return movements
})
</script>

<style scoped>
.movements-view {
  padding: 2rem;
}

.balance-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.balance-details {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.balance-details .income {
  color: #a8e6cf;
}

.balance-details .expense {
  color: #ffb3ba;
}

.add-movement {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

form {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

select, input {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex: 1;
  min-width: 150px;
}

button {
  padding: 0.5rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.filters {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.filters h3 {
  margin: 0;
}

.movements-list {
  background: white;
  padding: 1rem;
  border-radius: 8px;
}

.error {
  color: #dc3545;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .movements-view {
    padding: 1rem;
  }

  .balance-card {
    padding: 1rem;
  }

  .balance-details {
    flex-direction: column;
    gap: 0.5rem;
  }

  .add-movement {
    padding: 1rem;
  }

  select, input {
    min-width: 100%;
  }

  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .filters h3 {
    width: 100%;
  }
}
</style>
