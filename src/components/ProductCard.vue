<template>
  <div class="product-card" :class="{ 'low-stock': product.quantity <= product.minStock }">
    <h3>{{ product.name }}</h3>
    <p class="description">{{ product.description }}</p>
    <div class="product-info">
      <p><strong>Precio:</strong> ${{ product.price.toFixed(2) }}</p>
      <p><strong>Cantidad:</strong> {{ product.quantity }}</p>
      <p v-if="product.quantity <= product.minStock" class="alert">⚠️ Stock bajo</p>
    </div>
    <div v-if="showActions" class="actions">
      <button @click="$emit('edit', product)" class="btn-edit">Editar</button>
      <button @click="$emit('delete', product.id)" class="btn-delete">Eliminar</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  },
  showActions: {
    type: Boolean,
    default: true
  }
})

defineEmits(['edit', 'delete'])
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  background: white;
}

.product-card.low-stock {
  border-color: #ffc107;
  background: #fff9e6;
}

.description {
  color: #666;
  font-size: 0.9rem;
}

.product-info {
  margin: 1rem 0;
}

.alert {
  color: #ff9800;
  font-weight: bold;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-edit {
  background: #007bff;
  color: white;
}

.btn-delete {
  background: #dc3545;
  color: white;
}
</style>
