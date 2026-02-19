<template>
  <Layout>
    <div class="pos-view">
    <div class="pos-container">
      <div class="products-section">
        <h2>Productos Disponibles</h2>
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar por nombre o ID..."
            class="search-input"
          />
        </div>
        <div class="products-table-container">
          <table class="products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="product in filteredProducts"
                :key="product.id"
                @click="addToCart(product)"
                class="product-row"
              >
                <td>{{ product.id }}</td>
                <td>{{ product.name }}</td>
                <td>${{ product.price.toFixed(2) }}</td>
                <td>{{ product.quantity }}</td>
                <td>
                  <button @click.stop="addToCart(product)" class="btn-add-cart">+</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="cart-section">
        <h2>Carrito de Venta</h2>
        <div v-if="salesStore.currentSale.length === 0" class="empty-cart">
          Carrito vacío
        </div>
        <div v-else>
          <SaleItem
            v-for="item in salesStore.currentSale"
            :key="item.productId"
            :item="item"
            :editable="true"
            @update-quantity="(qty) => updateQuantity(item.productId, qty)"
            @remove="removeFromCart(item.productId)"
          />

          <div class="cart-total">
            <h3>Total: ${{ salesStore.currentSaleTotal.toFixed(2) }}</h3>
          </div>

          <div class="payment-section">
            <input
              v-model.number="paymentAmount"
              type="number"
              step="0.01"
              placeholder="Monto de pago"
            />
            <button @click="completeSale" class="btn-complete">Completar Venta</button>
            <button @click="cancelSale" class="btn-cancel">Cancelar</button>
          </div>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">{{ success }}</p>
      </div>
    </div>

    <div v-if="receipt" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Comprobante de Venta</h5>
            <button type="button" class="btn-close" @click="receipt = null"></button>
          </div>
          <div class="modal-body">
            <div class="receipt">
              <p><strong>ID:</strong> {{ receipt.id }}</p>
              <p><strong>Fecha:</strong> {{ new Date(receipt.date).toLocaleString() }}</p>
              <hr>
              <div v-for="item in receipt.items" :key="item.productId">
                <p>{{ item.name }} x{{ item.quantity }} - ${{ (item.price * item.quantity).toFixed(2) }}</p>
              </div>
              <hr>
              <p><strong>Total:</strong> ${{ receipt.total.toFixed(2) }}</p>
              <p><strong>Pago:</strong> ${{ receipt.payment.toFixed(2) }}</p>
              <p><strong>Cambio:</strong> ${{ receipt.change.toFixed(2) }}</p>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" @click="receipt = null">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useInventoryStore } from '@/stores/inventoryStore'
import { useSalesStore } from '@/stores/salesStore'
import Layout from '@/components/Layout.vue'
import SaleItem from '@/components/SaleItem.vue'

const inventoryStore = useInventoryStore()
const salesStore = useSalesStore()

const paymentAmount = ref(0)
const error = ref('')
const success = ref('')
const receipt = ref(null)
const searchQuery = ref('')

const filteredProducts = computed(() => {
  if (!searchQuery.value) return inventoryStore.allProducts
  
  const query = searchQuery.value.toLowerCase()
  return inventoryStore.allProducts.filter(product => 
    product.name.toLowerCase().includes(query) ||
    product.id.toString().includes(query)
  )
})

const addToCart = (product) => {
  error.value = ''
  try {
    salesStore.addItemToSale(product, 1)
  } catch (e) {
    error.value = e.message
  }
}

const removeFromCart = (productId) => {
  salesStore.removeItemFromSale(productId)
}

const updateQuantity = (productId, quantity) => {
  error.value = ''
  try {
    salesStore.updateItemQuantity(productId, quantity)
  } catch (e) {
    error.value = e.message
  }
}

const completeSale = () => {
  error.value = ''
  success.value = ''
  try {
    const sale = salesStore.completeSale(paymentAmount.value)
    success.value = 'Venta completada exitosamente'
    receipt.value = sale
    paymentAmount.value = 0
  } catch (e) {
    error.value = e.message
  }
}

const cancelSale = () => {
  if (confirm('¿Cancelar la venta actual?')) {
    salesStore.cancelSale()
    paymentAmount.value = 0
    error.value = ''
    success.value = ''
  }
}
</script>

<style scoped>
.pos-view {
  padding: 2rem;
}

.pos-view h2 {
  color: var(--text-primary);
}

.pos-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.products-section, .cart-section {
  background: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
}

.search-box {
  margin-bottom: 1rem;
}

.search-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 1rem;
  background: var(--bg-primary);
  color: var(--text-primary);
  box-shadow: inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light);
}

.search-input::placeholder {
  color: var(--text-secondary);
}

.products-table-container {
  max-height: 600px;
  overflow-y: auto;
}

.products-table {
  width: 100%;
  border-collapse: collapse;
}

.products-table thead {
  position: sticky;
  top: 0;
  background: var(--bg-secondary);
  z-index: 10;
}

.products-table th,
.products-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
  color: var(--text-primary);
}

.products-table th {
  font-weight: bold;
}

.product-row {
  cursor: pointer;
  transition: background 0.2s;
}

.product-row:hover {
  background: var(--bg-secondary);
}

.btn-add-cart {
  padding: 0.25rem 0.75rem;
  background: var(--success);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1.2rem;
}

.empty-cart {
  text-align: center;
  color: var(--text-secondary);
  padding: 2rem;
}

.cart-total {
  margin: 1rem 0;
  padding: 1rem;
  background: var(--bg-secondary);
  border-radius: 4px;
}

.cart-total h3 {
  color: var(--text-primary);
  margin: 0;
}

.payment-section {
  display: flex;
  gap: 0.5rem;
  flex-direction: column;
}

input {
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  background: var(--bg-primary);
  color: var(--text-primary);
  box-shadow: inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light);
}

input::placeholder {
  color: var(--text-secondary);
}

button {
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
}

.btn-complete {
  background: var(--success);
  color: white;
}

.btn-cancel {
  background: var(--text-secondary);
  color: white;
}

.error {
  color: var(--danger);
  margin-top: 1rem;
}

.success {
  color: var(--success);
  margin-top: 1rem;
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

.receipt {
  margin: 0;
  padding: 1rem;
  background: var(--bg-secondary);
  border-radius: 4px;
}

.receipt p {
  color: var(--text-primary);
  margin: 0.5rem 0;
}

.receipt hr {
  margin: 1rem 0;
  border-color: var(--border);
}

@media (max-width: 1024px) {
  .pos-container {
    grid-template-columns: 1fr;
  }

  .products-table-container {
    max-height: 400px;
  }
}

@media (max-width: 768px) {
  .pos-view {
    padding: 1rem;
  }

  .products-section, .cart-section {
    padding: 1rem;
  }

  .products-table-container {
    max-height: 300px;
  }

  .products-table th,
  .products-table td {
    padding: 0.5rem;
    font-size: 0.9rem;
  }

  .modal-content {
    padding: 1rem;
  }
}
</style>
