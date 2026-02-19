<template>
  <Layout>
    <div class="inventory-view">
      <div class="header">
        <h1>Inventario</h1>
        <div class="header-actions">
          <div class="view-controls">
            <label>Vista:</label>
            <select v-model="inventoryStore.viewMode" @change="inventoryStore.setViewMode(inventoryStore.viewMode)">
              <option value="grid">🟦 Grid</option>
              <option value="list">☰ Lista</option>
              <option value="compact">🟨 Compacto</option>
            </select>
          </div>
          <button @click="openAddModal" class="btn-add">+ Agregar Producto</button>
        </div>
      </div>

      <AlertBadge :count="inventoryStore.lowStockCount" />

      <div v-if="showModal" class="modal fade show d-block" tabindex="-1" @click.self="closeModal">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ editingProduct ? 'Editar Producto' : 'Agregar Producto' }}</h5>
              <button type="button" class="btn-close" @click="closeModal"></button>
            </div>
            <form @submit.prevent="handleSubmit">
              <div class="modal-body">
                <div class="mb-3">
                  <label class="form-label">Nombre</label>
                  <input v-model="formData.name" class="form-control" required />
                </div>
                <div class="mb-3">
                  <label class="form-label">Descripción</label>
                  <input v-model="formData.description" class="form-control" />
                </div>
                <div class="mb-3">
                  <label class="form-label">Precio</label>
                  <input v-model="formData.price" type="number" step="0.01" class="form-control" required />
                </div>
                <div class="mb-3">
                  <label class="form-label">Cantidad</label>
                  <input v-model="formData.quantity" type="number" class="form-control" required />
                </div>
                <div class="mb-3">
                  <label class="form-label">Stock mínimo</label>
                  <input v-model="formData.minStock" type="number" class="form-control" />
                </div>
                <div class="mb-3">
                  <label class="form-label">URL de imagen (opcional)</label>
                  <input v-model="formData.image" type="url" class="form-control" />
                </div>
                <p v-if="error" class="alert alert-danger">{{ error }}</p>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="closeModal">Cancelar</button>
                <button type="submit" class="btn btn-success">{{ editingProduct ? 'Actualizar' : 'Agregar' }}</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div class="products-grid" :class="inventoryStore.viewMode">
        <ProductCard
          v-for="product in inventoryStore.allProducts"
          :key="product.id"
          :product="product"
          :show-actions="true"
          :view-mode="inventoryStore.viewMode"
          @edit="openEditModal"
          @delete="handleDeleteProduct"
        />
      </div>

      <div v-if="deleteConfirm" class="modal fade show d-block" tabindex="-1" @click.self="deleteConfirm = null">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">¿Eliminar Producto?</h5>
              <button type="button" class="btn-close" @click="deleteConfirm = null"></button>
            </div>
            <div class="modal-body">
              <p>¿Estás seguro de eliminar "{{ deleteConfirm.name }}"?</p>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="deleteConfirm = null">Cancelar</button>
              <button class="btn btn-danger" @click="confirmDelete">Eliminar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import { useInventoryStore } from '@/stores/inventoryStore'
import Layout from '@/components/Layout.vue'
import ProductCard from '@/components/ProductCard.vue'
import AlertBadge from '@/components/AlertBadge.vue'

const inventoryStore = useInventoryStore()

const showModal = ref(false)
const deleteConfirm = ref(null)
const formData = ref({
  name: '',
  description: '',
  price: '',
  quantity: '',
  minStock: 5,
  image: ''
})

const editingProduct = ref(null)
const error = ref('')

const openAddModal = () => {
  editingProduct.value = null
  formData.value = { name: '', description: '', price: '', quantity: '', minStock: 5, image: '' }
  error.value = ''
  showModal.value = true
}

const openEditModal = (product) => {
  editingProduct.value = product
  formData.value = { ...product }
  error.value = ''
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingProduct.value = null
  formData.value = { name: '', description: '', price: '', quantity: '', minStock: 5, image: '' }
  error.value = ''
}

const handleSubmit = () => {
  error.value = ''
  try {
    if (editingProduct.value) {
      inventoryStore.updateProduct(editingProduct.value.id, formData.value)
    } else {
      inventoryStore.addProduct(formData.value)
    }
    closeModal()
  } catch (e) {
    error.value = e.message
  }
}

const handleDeleteProduct = (product) => {
  deleteConfirm.value = product
}

const confirmDelete = () => {
  inventoryStore.deleteProduct(deleteConfirm.value.id)
  deleteConfirm.value = null
}
</script>

<style scoped>
.inventory-view {
  padding: 2rem;
}

.inventory-view h1, .inventory-view h2 {
  color: var(--text-primary);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.header-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.btn-add {
  padding: 0.75rem 1.5rem;
  background: var(--success);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
  white-space: nowrap;
}

.view-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.view-controls label {
  font-weight: 500;
  color: var(--text-primary);
}

.view-controls select {
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg-primary);
  color: var(--text-primary);
  cursor: pointer;
}

.add-product {
  background: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 8px;
  margin: 1rem 0;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
}

form {
  gap: 0.5rem;
}

.form-group {
  margin-bottom: 1rem;
  width: 100%;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
  font-weight: 500;
}

input {
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  flex: 1;
  min-width: 150px;
  background: var(--bg-primary);
  color: var(--text-primary);
}

input::placeholder {
  color: var(--text-secondary);
}

button {
  padding: 0.5rem 1rem;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.products-grid {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}

.products-grid.grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.products-grid.list {
  grid-template-columns: 1fr;
}

.products-grid.compact {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}

.modal {
  background: rgba(0,0,0,0.5);
}

.modal-content {
  background: var(--bg-primary);
  color: var(--text-primary);
}

.modal-header {
  border-bottom-color: var(--border);
}

.modal-footer {
  border-top-color: var(--border);
}

.modal-title {
  color: var(--text-primary);
}

.form-label {
  color: var(--text-primary);
}

.form-control {
  background: var(--bg-primary);
  color: var(--text-primary);
  border-color: var(--border);
}

.form-control:focus {
  background: var(--bg-primary);
  color: var(--text-primary);
  border-color: var(--primary);
}

.modal-body p {
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .inventory-view {
    padding: 1rem;
  }

  .header {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }

  .view-controls {
    justify-content: center;
  }

  .add-product {
    padding: 1rem;
  }

  .products-grid.grid,
  .products-grid.compact {
    grid-template-columns: 1fr;
  }

  input {
    min-width: 100%;
  }

  .modal-content {
    padding: 1rem;
  }
}
</style>
