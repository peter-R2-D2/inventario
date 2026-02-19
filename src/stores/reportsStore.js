import { defineStore } from 'pinia'
import { useSalesStore } from './salesStore'
import { useMovementsStore } from './movementsStore'
import { exporters } from '@/utils/exporters'

export const useReportsStore = defineStore('reports', {
  state: () => ({
    generatedReports: []
  }),

  getters: {
    recentReports: (state) => state.generatedReports.slice(-10)
  },

  actions: {
    generateReport(period = 'day') {
      const salesStore = useSalesStore()
      const movementsStore = useMovementsStore()

      let sales = []
      let periodText = ''

      switch (period) {
        case 'day':
          sales = salesStore.salesByDay
          periodText = 'Día'
          break
        case 'week':
          sales = salesStore.salesByWeek
          periodText = 'Semana'
          break
        case 'month':
          sales = salesStore.salesByMonth
          periodText = 'Mes'
          break
      }

      const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0)

      const report = {
        id: Date.now().toString(),
        title: `Reporte de Ventas - ${periodText}`,
        period: periodText,
        sales,
        totalSales,
        movements: movementsStore.allMovements,
        balance: movementsStore.balance,
        generatedAt: new Date().toISOString()
      }

      this.generatedReports.push(report)
      return report
    },

    exportToPDF(report) {
      exporters.exportToPDF(report, `reporte-${report.period}-${Date.now()}.pdf`)
    },

    exportToExcel(report) {
      exporters.exportToExcel(report, `reporte-${report.period}-${Date.now()}.xlsx`)
    }
  }
})
