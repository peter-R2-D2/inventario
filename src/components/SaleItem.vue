<template>
  <div class="sale-item">
    <div class="item-info">
      <h4>{{ item.name }}</h4>
      <p>Precio: ${{ item.price.toFixed(2) }}</p>
    </div>
    <div class="item-controls">
      <input
        v-if="editable"
        v-model.number="localQuantity"
        type="number"
        min="1"
        @change="updateQuantity"
      />
      <span v-else>Cantidad: {{ item.quantity }}</span>
      <p class="subtotal">Subtotal: ${{ (item.price * item.quantity).toFixed(2) }}</p>
    </div>
    <button v-if="editable" @click="$emit('remove')" class="btn-remove">✕</button>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  editable: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update-quantity', 'remove'])

const localQuantity = ref(props.item.quantity)

watch(() => props.item.quantity, (newVal) => {
  localQuantity.value = newVal
})

const updateQuantity = () => {
  emit('update-quantity', localQuantity.value)
}
</script>

<style scoped>
.sale-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  background: white;
}

.item-info h4 {
  margin: 0 0 0.5rem 0;
}

.item-controls {
  display: flex;
  gap: 1rem;
  align-items: center;
}

input {
  width: 60px;
  padding: 0.25rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.subtotal {
  font-weight: bold;
  color: #28a745;
}

.btn-remove {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  cursor: pointer;
}
</style>
