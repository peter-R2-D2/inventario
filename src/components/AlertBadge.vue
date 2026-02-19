<template>
  <div v-if="count > 0" class="alert-badge">
    <span class="badge">{{ count }}</span>
    <span class="text">Productos con stock bajo</span>
  </div>
</template>

<script setup>
defineProps({
  count: {
    type: Number,
    required: true
  }
})
</script>

<style scoped>
.alert-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--warning);
  border-radius: 4px;
  color: var(--text-primary);
  box-shadow: 2px 2px 4px var(--shadow-dark), -2px -2px 4px var(--shadow-light);
}

.badge {
  background: var(--warning);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 50%;
  font-weight: bold;
  min-width: 24px;
  text-align: center;
}

.text {
  color: var(--text-primary);
}
</style>
