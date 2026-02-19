<template>
  <Layout>
    <div class="reports-view">
    <h1>Reportes</h1>

    <div class="report-generator">
      <h2>Seleccionar Período</h2>
      <div class="controls">
        <select v-model="selectedPeriod" @change="handlePeriodChange">
          <option value="day">Día</option>
          <option value="week">Semana</option>
          <option value="month">Mes</option>
        </select>
      </div>
    </div>

    <div v-if="currentReport" class="report-preview">
      <div class="report-header">
        <h2>Vista Previa del Reporte</h2>
        <div class="download-buttons">
          <button @click="downloadPDF" class="btn-pdf">📄 Descargar PDF</button>
          <button @click="downloadExcel" class="btn-excel">📊 Descargar Excel</button>
        </div>
      </div>
      <div class="report-summary">
        <h3>{{ currentReport.title }}</h3>
        <p><strong>Período:</strong> {{ currentReport.period }}</p>
        <p><strong>Total de Ventas:</strong> ${{ currentReport.totalSales.toFixed(2) }}</p>
        <p><strong>Número de Ventas:</strong> {{ currentReport.sales.length }}</p>
        <p><strong>Balance:</strong> ${{ currentReport.balance.toFixed(2) }}</p>
      </div>

      <div class="sales-table">
        <h3>Detalle de Ventas</h3>
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>ID Venta</th>
              <th>Productos</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="sale in currentReport.sales" :key="sale.id">
              <tr class="sale-row">
                <td>{{ new Date(sale.date).toLocaleString() }}</td>
                <td>{{ sale.id }}</td>
                <td>{{ sale.items.length }} producto(s)</td>
                <td>${{ sale.total.toFixed(2) }}</td>
              </tr>
              <tr v-for="item in sale.items" :key="item.productId" class="item-row">
                <td colspan="2" class="item-detail">
                  <span class="item-id">ID: {{ item.productId }}</span> - {{ item.name }}
                </td>
                <td>Cantidad: {{ item.quantity }}</td>
                <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useReportsStore } from '@/stores/reportsStore'
import Layout from '@/components/Layout.vue'

const reportsStore = useReportsStore()

const selectedPeriod = ref('day')
const currentReport = ref(null)

onMounted(() => {
  currentReport.value = reportsStore.generateReport('day')
})

const handlePeriodChange = () => {
  currentReport.value = reportsStore.generateReport(selectedPeriod.value)
}

const downloadPDF = () => {
  reportsStore.exportToPDF(currentReport.value)
}

const downloadExcel = () => {
  reportsStore.exportToExcel(currentReport.value)
}
</script>

<style scoped>
.reports-view {
  padding: 2rem;
}

.reports-view h1, .reports-view h2, .reports-view h3 {
  color: var(--text-primary);
}

.report-generator {
  background: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
}

.controls {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

select {
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  flex: 1;
  min-width: 150px;
  background: var(--bg-primary);
  color: var(--text-primary);
}

button {
  padding: 0.5rem 1.5rem;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.report-preview {
  background: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);
}

.report-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.download-buttons {
  display: flex;
  gap: 0.5rem;
}

.btn-pdf, .btn-excel {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.btn-pdf {
  background: var(--danger);
  color: white;
}

.btn-excel {
  background: var(--success);
  color: white;
}

.report-summary {
  background: var(--bg-secondary);
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.report-summary p {
  color: var(--text-primary);
  margin: 0.5rem 0;
}

.sales-table {
  margin-top: 1rem;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 500px;
}

th, td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
  color: var(--text-primary);
}

th {
  background: var(--bg-secondary);
  font-weight: bold;
}

tr:hover {
  background: var(--bg-secondary);
}

.sale-row {
  font-weight: bold;
  background: var(--bg-secondary);
}

.item-row {
  font-size: 0.9rem;
  background: var(--bg-primary);
}

.item-detail {
  padding-left: 2rem !important;
}

.item-id {
  color: var(--text-secondary);
  font-weight: bold;
}

@media (max-width: 768px) {
  .reports-view {
    padding: 1rem;
  }

  .report-generator {
    padding: 1rem;
  }

  .controls {
    flex-direction: column;
  }

  select {
    width: 100%;
  }

  button {
    width: 100%;
  }

  .report-preview {
    padding: 1rem;
  }
}
</style>
