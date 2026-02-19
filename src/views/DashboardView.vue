<template>
  <div class="dashboard-view">
    <h1>Dashboard</h1>

    <div class="stats-grid">
      <div class="stat-card">
        <h3>Ventas del Día</h3>
        <p class="stat-value">{{ formatters.formatCurrency(dailySales) }}</p>
        <p class="stat-count">{{ salesStore.salesByDay.length }} ventas</p>
      </div>

      <div class="stat-card">
        <h3>Ventas de la Semana</h3>
        <p class="stat-value">{{ formatters.formatCurrency(weeklySales) }}</p>
        <p class="stat-count">{{ salesStore.salesByWeek.length }} ventas</p>
      </div>

      <div class="stat-card">
        <h3>Ventas del Mes</h3>
        <p class="stat-value">{{ formatters.formatCurrency(monthlySales) }}</p>
        <p class="stat-count">{{ salesStore.salesByMonth.length }} ventas</p>
      </div>

      <div class="stat-card">
        <h3>Balance</h3>
        <p class="stat-value">{{ formatters.formatCurrency(movementsStore.balance) }}</p>
        <p class="stat-count">{{ movementsStore.allMovements.length }} movimientos</p>
      </div>
    </div>

    <div class="charts-grid">
      <ChartWidget
        :data="salesChartData"
        type="line"
        title="Ventas de los últimos 7 días"
      />
      
      <ChartWidget
        :data="productsChartData"
        type="bar"
        title="Productos con Stock Bajo"
      />
    </div>

    <div class="recent-sales">
      <h2>Ventas Recientes</h2>
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Items</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sale in recentSales" :key="sale.id">
            <td>{{ formatters.formatDate(sale.date) }}</td>
            <td>{{ sale.items.length }}</td>
            <td>{{ formatters.formatCurrency(sale.total) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSalesStore } from '@/stores/salesStore'
import { useMovementsStore } from '@/stores/movementsStore'
import { useInventoryStore } from '@/stores/inventoryStore'
import { formatters } from '@/utils/formatters'
import ChartWidget from '@/components/ChartWidget.vue'

const salesStore = useSalesStore()
const movementsStore = useMovementsStore()
const inventoryStore = useInventoryStore()

const dailySales = computed(() => {
  return salesStore.salesByDay.reduce((sum, sale) => sum + sale.total, 0)
})

const weeklySales = computed(() => {
  return salesStore.salesByWeek.reduce((sum, sale) => sum + sale.total, 0)
})

const monthlySales = computed(() => {
  return salesStore.salesByMonth.reduce((sum, sale) => sum + sale.total, 0)
})

const recentSales = computed(() => {
  return [...salesStore.sales].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10)
})

const salesChartData = computed(() => {
  const last7Days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    last7Days.push(date.toLocaleDateString())
  }

  const salesByDate = last7Days.map(date => {
    const sales = salesStore.sales.filter(s => 
      new Date(s.date).toLocaleDateString() === date
    )
    return sales.reduce((sum, sale) => sum + sale.total, 0)
  })

  return {
    labels: last7Days,
    datasets: [{
      label: 'Ventas',
      data: salesByDate,
      borderColor: '#007bff',
      backgroundColor: 'rgba(0, 123, 255, 0.1)',
      tension: 0.4
    }]
  }
})

const productsChartData = computed(() => {
  const lowStock = inventoryStore.lowStockProducts.slice(0, 5)
  
  return {
    labels: lowStock.map(p => p.name),
    datasets: [{
      label: 'Cantidad',
      data: lowStock.map(p => p.quantity),
      backgroundColor: '#ffc107'
    }]
  }
})
</script>

<style scoped>
.dashboard-view {
  padding: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stat-card h3 {
  margin: 0 0 1rem 0;
  color: #666;
  font-size: 0.9rem;
  text-transform: uppercase;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #007bff;
  margin: 0;
}

.stat-count {
  color: #999;
  margin: 0.5rem 0 0 0;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.recent-sales {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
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
  .dashboard-view {
    padding: 1rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .charts-grid {
    grid-template-columns: 1fr;
  }

  .stat-value {
    font-size: 1.5rem;
  }
}
</style>
