import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

export const exporters = {
  exportToPDF(data, filename = 'reporte.pdf') {
    const doc = new jsPDF()

    // Título
    doc.setFontSize(18)
    doc.text(data.title, 20, 20)

    // Información general
    doc.setFontSize(12)
    doc.text(`Periodo: ${data.period}`, 20, 30)
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 37)
    doc.text(`Numero de Ventas: ${data.sales.length}`, 20, 44)

    // Preparar datos para la tabla
    const tableData = []

    data.sales.forEach(sale => {
      // Agregar fila de encabezado de venta
      tableData.push([
        { content: `Venta ID: ${sale.id}`, colSpan: 2, styles: { fontStyle: 'bold', fillColor: [220, 220, 220] } },
        { content: new Date(sale.date).toLocaleString(), colSpan: 2, styles: { fontStyle: 'bold', fillColor: [220, 220, 220] } }
      ])

      // Agregar productos de la venta
      if (sale.items && sale.items.length > 0) {
        sale.items.forEach(item => {
          tableData.push([
            `ID: ${item.productId}`,
            item.name,
            `x${item.quantity}`,
            `$${(item.price * item.quantity).toFixed(2)}`
          ])
        })
      }

      // Agregar subtotal de la venta
      tableData.push([
        { content: '', colSpan: 2 },
        { content: 'Subtotal:', styles: { fontStyle: 'bold' } },
        { content: `$${sale.total.toFixed(2)}`, styles: { fontStyle: 'bold' } }
      ])

      // Línea separadora
      tableData.push([{ content: '', colSpan: 4, styles: { minCellHeight: 3 } }])
    })

    // Agregar fila de total general
    tableData.push([
      { content: '', colSpan: 2 },
      { content: 'TOTAL GENERAL:', styles: { fontStyle: 'bold', fillColor: [100, 100, 100], textColor: [255, 255, 255] } },
      { content: `$${data.totalSales.toFixed(2)}`, styles: { fontStyle: 'bold', fillColor: [100, 100, 100], textColor: [255, 255, 255] } }
    ])

    // Crear tabla
    autoTable(doc, {
      startY: 50,
      head: [['ID Producto', 'Producto', 'Cantidad', 'Total']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [66, 66, 66] },
      styles: { fontSize: 9 },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 80 },
        2: { cellWidth: 30 },
        3: { cellWidth: 40, halign: 'right' }
      }
    })

    doc.save(filename)
  },

  exportToExcel(data, filename = 'reporte.xlsx') {
    const wb = XLSX.utils.book_new()

    // Hoja de ventas detalladas
    const salesData = []
    data.sales.forEach(sale => {
      sale.items.forEach(item => {
        salesData.push({
          'ID Venta': sale.id,
          'Fecha': new Date(sale.date).toLocaleDateString(),
          'ID Producto': item.productId,
          'Producto': item.name,
          'Cantidad': item.quantity,
          'Precio Unitario': item.price,
          'Subtotal': item.price * item.quantity,
          'Total Venta': sale.total
        })
      })
    })

    const ws = XLSX.utils.json_to_sheet(salesData)
    XLSX.utils.book_append_sheet(wb, ws, 'Ventas Detalladas')

    // Hoja de resumen
    const summaryData = [{
      'Concepto': 'Total Ventas',
      'Monto': data.totalSales
    }, {
      'Concepto': 'Número de Ventas',
      'Monto': data.sales.length
    }, {
      'Concepto': 'Balance',
      'Monto': data.balance
    }]

    const wsSummary = XLSX.utils.json_to_sheet(summaryData)
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Resumen')

    XLSX.writeFile(wb, filename)
  }
}
