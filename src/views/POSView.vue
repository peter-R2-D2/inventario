<template>
  <Layout>
    <div class="pos-view">
    <div class="pos-container">
      <div class="products-section">
        <h2>Productos Disponibles</h2>
        <div class="products-list">
          <div
            v-for="product in inventoryStore.allProducts"
            :key="product.id"
            class="product-item"
            @click="addToCart(product)"
          >
            <h4>{{ product.name }}</h4>
            <p>${{ product.price.toFixed(2) }}</p>
            <p class="stock">Stock: {{ product.quantity }}</p>
          </div>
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

    <div v-if="receipt" class="modal">
      <div class="modal-content">
        <h2>Comprobante de Venta</h2>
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
        <button @click="receipt = null">Cerrar</button>
      </div>
    </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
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

.pos-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.products-section, .cart-section {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
}

.products-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
  max-height: 600px;
  overflow-y: auto;
}

.product-item {
  border: 1px solid #ddd;
  padding: 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.product-item:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
}

.stock {
  color: #666;
  font-size: 0.9rem;
}

.empty-cart {
  text-align: center;
  color: #999;
  padding: 2rem;
}

.cart-total {
  margin: 1rem 0;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.payment-section {
  display: flex;
  gap: 0.5rem;
  flex-direction: column;
}

input {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

button {
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

.btn-complete {
  background: #28a745;
  color: white;
}

.btn-cancel {
  background: #6c757d;
  color: white;
}

.error {
  color: #dc3545;
  margin-top: 1rem;
}

.success {
  color: #28a745;
  margin-top: 1rem;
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
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.receipt {
  margin: 1rem 0;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.receipt hr {
  margin: 1rem 0;
}

@media (max-width: 1024px) {
  .pos-container {
    grid-template-columns: 1fr;
  }

  .products-list {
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

  .products-list {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    max-height: 300px;
  }

  .product-item {
    padding: 0.75rem;
  }

  .modal-content {
    padding: 1rem;
  }
}
</style>
