<template>
  <Layout>
    <div class="reports-view">
    <h1>Reportes</h1>

    <div class="report-generator">
      <h2>Generar Reporte</h2>
      <div class="controls">
        <select v-model="selectedPeriod">
          <option value="day">Día</option>
          <option value="week">Semana</option>
          <option value="month">Mes</option>
        </select>
        <select v-model="selectedFormat">
          <option value="pdf">PDF</option>
          <option value="excel">Excel</option>
        </select>
        <button @click="handleGenerateReport">Generar y Descargar</button>
      </div>
    </div>

    <div v-if="currentReport" class="report-preview">
      <h2>Vista Previa del Reporte</h2>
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
              <th>ID</th>
              <th>Items</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in currentReport.sales" :key="sale.id">
              <td>{{ new Date(sale.date).toLocaleString() }}</td>
              <td>{{ sale.id }}</td>
              <td>{{ sale.items.length }}</td>
              <td>${{ sale.total.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import { useReportsStore } from '@/stores/reportsStore'
import Layout from '@/components/Layout.vue'

const reportsStore = useReportsStore()

const selectedPeriod = ref('day')
const selectedFormat = ref('pdf')
const currentReport = ref(null)

const handleGenerateReport = () => {
  currentReport.value = reportsStore.generateReport(selectedPeriod.value)
  
  if (selectedFormat.value === 'pdf') {
    reportsStore.exportToPDF(currentReport.value)
  } else {
    reportsStore.exportToExcel(currentReport.value)
  }
}
</script>

<style scoped>
.reports-view {
  padding: 2rem;
}

.report-generator {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.controls {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex: 1;
  min-width: 150px;
}

button {
  padding: 0.5rem 1.5rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.report-preview {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
}

.report-summary {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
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
  border-bottom: 1px solid #ddd;
}

th {
  background: #f8f9fa;
  font-weight: bold;
}

tr:hover {
  background: #f8f9fa;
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
