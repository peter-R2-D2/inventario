<template>
  <Layout>
    <div class="inventory-view">
      <div class="header">
        <h1>Inventario</h1>
        <div class="view-controls">
          <label>Vista:</label>
          <select v-model="inventoryStore.viewMode" @change="inventoryStore.setViewMode(inventoryStore.viewMode)">
            <option value="grid">🟦 Grid</option>
            <option value="list">☰ Lista</option>
            <option value="compact">🟨 Compacto</option>
          </select>
        </div>
      </div>
      
      <AlertBadge :count="inventoryStore.lowStockCount" />

      <div class="add-product">
        <h2>Agregar Producto</h2>
        <form @submit.prevent="handleAddProduct">
          <input v-model="newProduct.name" placeholder="Nombre" required />
          <input v-model="newProduct.description" placeholder="Descripción" />
          <input v-model="newProduct.price" type="number" step="0.01" placeholder="Precio" required />
          <input v-model="newProduct.quantity" type="number" placeholder="Cantidad" required />
          <input v-model="newProduct.minStock" type="number" placeholder="Stock mínimo" />
          <input v-model="newProduct.image" type="url" placeholder="URL de imagen (opcional)" />
          <button type="submit">Agregar</button>
        </form>
        <p v-if="error" class="error">{{ error }}</p>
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

      <div v-if="editingProduct" class="modal">
        <div class="modal-content">
          <h2>Editar Producto</h2>
          <form @submit.prevent="handleUpdateProduct">
            <input v-model="editingProduct.name" placeholder="Nombre" required />
            <input v-model="editingProduct.description" placeholder="Descripción" />
            <input v-model="editingProduct.price" type="number" step="0.01" placeholder="Precio" required />
            <input v-model="editingProduct.quantity" type="number" placeholder="Cantidad" required />
            <input v-model="editingProduct.minStock" type="number" placeholder="Stock mínimo" />
            <input v-model="editingProduct.image" type="url" placeholder="URL de la imagen (opcional)" />
            <div class="modal-actions">
              <button type="submit">Guardar</button>
              <button type="button" @click="editingProduct = null">Cancelar</button>
            </div>
          </form>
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

const newProduct = ref({
  name: '',
  description: '',
  price: '',
  quantity: '',
  minStock: 5,
  image: ''
})

const editingProduct = ref(null)
const error = ref('')

const handleAddProduct = () => {
  error.value = ''
  try {
    inventoryStore.addProduct(newProduct.value)
    newProduct.value = { name: '', description: '', price: '', quantity: '', minStock: 5, image: '' }
  } catch (e) {
    error.value = e.message
  }
}

const openEditModal = (product) => {
  editingProduct.value = { ...product }
}

const handleUpdateProduct = () => {
  try {
    inventoryStore.updateProduct(editingProduct.value.id, editingProduct.value)
    editingProduct.value = null
  } catch (e) {
    error.value = e.message
  }
}

const handleDeleteProduct = (id) => {
  if (confirm('¿Estás seguro de eliminar este producto?')) {
    inventoryStore.deleteProduct(id)
  }
}
</script>

<style scoped>
.inventory-view {
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.view-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.view-controls label {
  font-weight: 500;
}

.view-controls select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  cursor: pointer;
}

.add-product {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin: 1rem 0;
}

form {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

input {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex: 1;
  min-width: 150px;
}

button {
  padding: 0.5rem 1rem;
  background: #28a745;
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
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.error {
  color: #dc3545;
  margin-top: 0.5rem;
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
