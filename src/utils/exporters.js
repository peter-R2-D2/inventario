import jsPDF from 'jspdf'
import * as XLSX from 'xlsx'

export const exporters = {
  exportToPDF(data, filename = 'reporte.pdf') {
    const doc = new jsPDF()
    
    doc.setFontSize(18)
    doc.text(data.title, 20, 20)
    
    doc.setFontSize(12)
    doc.text(`Período: ${data.period}`, 20, 35)
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 45)
    
    let y = 60
    
    if (data.sales && data.sales.length > 0) {
      doc.setFontSize(14)
      doc.text('Ventas', 20, y)
      y += 10
      
      doc.setFontSize(10)
      data.sales.forEach(sale => {
        doc.text(`${new Date(sale.date).toLocaleDateString()} - $${sale.total.toFixed(2)}`, 20, y)
        y += 7
        if (y > 270) {
          doc.addPage()
          y = 20
        }
      })
    }
    
    y += 10
    doc.setFontSize(14)
    doc.text(`Total Ventas: $${data.totalSales.toFixed(2)}`, 20, y)
    
    doc.save(filename)
  },

  exportToExcel(data, filename = 'reporte.xlsx') {
    const wb = XLSX.utils.book_new()
    
    const salesData = data.sales.map(sale => ({
      'Fecha': new Date(sale.date).toLocaleDateString(),
      'ID': sale.id,
      'Total': sale.total,
      'Items': sale.items.length
    }))
    
    const ws = XLSX.utils.json_to_sheet(salesData)
    XLSX.utils.book_append_sheet(wb, ws, 'Ventas')
    
    const summaryData = [{
      'Concepto': 'Total Ventas',
      'Monto': data.totalSales
    }]
    
    const wsSummary = XLSX.utils.json_to_sheet(summaryData)
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen')
    
    XLSX.writeFile(wb, filename)
  }
}
