<template>
  <div class="product-card" :class="{ 'low-stock': product.quantity <= product.minStock, 'list-view': viewMode === 'list', 'compact-view': viewMode === 'compact' }">
    <img v-if="product.image" :src="product.image" :alt="product.name" class="product-image" />
    <div class="product-content">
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
  },
  viewMode: {
    type: String,
    default: 'grid'
  }
})

defineEmits(['edit', 'delete'])
</script>

<style scoped>
.product-card {
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
  background: var(--bg-primary);
  display: flex;
  flex-direction: column;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
}

.product-card.low-stock {
  border-color: var(--warning);
  background: var(--bg-secondary);
}

.product-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.product-content {
  flex: 1;
}

.product-content h3 {
  color: var(--text-primary);
}

.description {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.product-info {
  margin: 1rem 0;
  color: var(--text-primary);
}

.alert {
  color: var(--warning);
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
  background: var(--accent);
  color: white;
}

.btn-delete {
  background: var(--danger);
  color: white;
}

/* List View */
.product-card.list-view {
  flex-direction: row;
  gap: 1rem;
}

.product-card.list-view .product-image {
  width: 100px;
  height: 100px;
  margin-bottom: 0;
}

/* Compact View */
.product-card.compact-view {
  padding: 0.5rem;
}

.product-card.compact-view .product-image {
  height: 80px;
}

.product-card.compact-view h3 {
  font-size: 0.9rem;
}

.product-card.compact-view .description {
  font-size: 0.8rem;
}
</style>
