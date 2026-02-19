<template>
  <div class="movement-row" :class="movement.type">
    <div class="movement-info">
      <span class="type-badge">{{ movement.type === 'income' ? 'Ingreso' : 'Egreso' }}</span>
      <p class="description">{{ movement.description }}</p>
      <p class="date">{{ new Date(movement.date).toLocaleString() }}</p>
    </div>
    <div class="movement-amount" :class="movement.type">
      {{ movement.type === 'income' ? '+' : '-' }}${{ movement.amount.toFixed(2) }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  movement: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.movement-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  background: white;
}

.movement-row.income {
  border-left: 4px solid #28a745;
}

.movement-row.expense {
  border-left: 4px solid #dc3545;
}

.type-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.income .type-badge {
  background: #d4edda;
  color: #155724;
}

.expense .type-badge {
  background: #f8d7da;
  color: #721c24;
}

.description {
  margin: 0.5rem 0;
  font-weight: 500;
}

.date {
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.movement-amount {
  font-size: 1.5rem;
  font-weight: bold;
}

.movement-amount.income {
  color: #28a745;
}

.movement-amount.expense {
  color: #dc3545;
}
</style>
