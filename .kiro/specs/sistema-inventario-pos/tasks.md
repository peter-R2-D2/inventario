# Implementation Plan: Sistema de Inventario con Punto de Venta

## Overview

Este plan de implementación desglosa el desarrollo del Sistema de Inventario con POS en tareas incrementales. El sistema se construirá usando Vue.js 3, Vite, Pinia para gestión de estado, y Vue Router para navegación. Cada tarea construye sobre las anteriores, asegurando que el código se integre progresivamente sin dejar componentes huérfanos.

## Tasks

- [ ] 1. Configurar infraestructura base y utilidades
  - [ ] 1.1 Instalar dependencias necesarias (fast-check, bcryptjs, chart.js, jspdf, xlsx)
    - Ejecutar `npm install bcryptjs chart.js vue-chartjs jspdf xlsx`
    - Ejecutar `npm install --save-dev fast-check vitest @vitest/ui`
    - Configurar vitest en vite.config.js si no está configurado
    - _Requirements: Todos los módulos_

  - [ ] 1.2 Crear utilidades de almacenamiento (src/utils/storage.js)
    - Implementar funciones para guardar/cargar datos de localStorage
    - Implementar manejo de errores para cuota excedida
    - Implementar serialización/deserialización JSON segura
    - _Requirements: 10.1, 10.2, 10.3_

  - [ ] 1.3 Crear utilidades de validación (src/utils/validators.js)
    - Implementar validadores para campos requeridos
    - Implementar validadores de formato (email, números positivos)
    - Implementar validadores de rango
    - _Requirements: 2.2, 5.2, 8.3_

  - [ ]* 1.4 Escribir property test para persistencia de datos
    - **Property 31: Cambios en productos persisten**
    - **Validates: Requirements 10.1**

  - [ ]* 1.5 Escribir property test para integridad de serialización
    - **Property 32: Ventas persisten completamente**
    - **Validates: Requirements 10.2**

- [ ] 2. Implementar authStore y sistema de autenticación
  - [ ] 2.1 Crear authStore (src/stores/authStore.js)
    - Definir state: currentUser, users, isAuthenticated
    - Implementar action: hashPassword usando bcryptjs
    - Implementar action: verifyPassword
    - Implementar action: login con validación de credenciales
    - Implementar action: logout
    - Implementar action: register (solo para admins)
    - Implementar getters: isAdmin, canRegisterUsers
    - Cargar usuarios desde localStorage al inicializar
    - Crear usuario admin por defecto si no existe
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ]* 2.2 Escribir property test para autenticación válida
    - **Property 1: Credenciales válidas permiten autenticación**
    - **Validates: Requirements 1.1**

  - [ ]* 2.3 Escribir property test para rechazo de credenciales inválidas
    - **Property 2: Credenciales inválidas son rechazadas**
    - **Validates: Requirements 1.2**

  - [ ]* 2.4 Escribir property test para persistencia de sesión
    - **Property 3: Sesiones persisten durante el uso**
    - **Validates: Requirements 1.3**

  - [ ]* 2.5 Escribir property test para limpieza de sesión
    - **Property 4: Logout limpia el estado de sesión**
    - **Validates: Requirements 1.4**

  - [ ]* 2.6 Escribir property test para almacenamiento seguro de contraseñas
    - **Property 5: Contraseñas nunca se almacenan en texto plano**
    - **Validates: Requirements 1.5**

  - [ ]* 2.7 Escribir property test para autorización de creación de usuarios
    - **Property 6: Solo administradores pueden crear usuarios**
    - **Validates: Requirements 2.1, 2.3**

  - [ ]* 2.8 Escribir property test para unicidad de usernames
    - **Property 8: Usernames son únicos**
    - **Validates: Requirements 2.4**

  - [ ] 2.9 Crear composable useAuth (src/composables/useAuth.js)
    - Exponer isAuthenticated, currentUser, isAdmin como refs
    - Implementar requireAuth() para proteger rutas
    - Implementar requireAdmin() para operaciones administrativas
    - _Requirements: 1.1, 2.1_

  - [ ] 2.10 Actualizar loginView.vue para usar authStore
    - Conectar formulario con authStore.login
    - Mostrar errores de autenticación
    - Redirigir a dashboard después de login exitoso
    - _Requirements: 1.1, 1.2_

  - [ ] 2.11 Actualizar registerView.vue para usar authStore
    - Conectar formulario con authStore.register
    - Validar que solo admins puedan acceder
    - Mostrar errores de validación
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ]* 2.12 Escribir unit tests para casos edge de autenticación
    - Test: login con campos vacíos
    - Test: login con usuario inexistente
    - Test: registro con username duplicado
    - Test: registro por usuario no-admin debe fallar
    - _Requirements: 1.2, 2.3, 2.4_

- [ ] 3. Checkpoint - Verificar autenticación
  - Asegurar que todos los tests pasen
  - Verificar que login/logout funcionen correctamente
  - Verificar que solo admins puedan registrar usuarios
  - Preguntar al usuario si hay dudas o problemas

- [ ] 4. Implementar inventoryStore y gestión de productos
  - [ ] 4.1 Crear inventoryStore (src/stores/inventoryStore.js)
    - Definir state: products, lowStockProducts
    - Implementar action: addProduct con validación
    - Implementar action: updateProduct
    - Implementar action: deleteProduct
    - Implementar action: getProduct
    - Implementar action: updateStock
    - Implementar action: checkLowStock
    - Implementar getters: allProducts, lowStockCount, getProductById
    - Cargar productos desde localStorage al inicializar
    - Persistir cambios en localStorage
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 6.1_

  - [ ]* 4.2 Escribir property test para agregar productos
    - **Property 12: Productos se pueden agregar al inventario**
    - **Validates: Requirements 5.1, 5.5**

  - [ ]* 4.3 Escribir property test para validación de campos de producto
    - **Property 13: Productos requieren campos obligatorios**
    - **Validates: Requirements 5.2**

  - [ ]* 4.4 Escribir property test para edición de productos
    - **Property 14: Productos se pueden editar**
    - **Validates: Requirements 5.3, 5.6**

  - [ ]* 4.5 Escribir property test para eliminación de productos
    - **Property 15: Productos se pueden eliminar**
    - **Validates: Requirements 5.4**

  - [ ]* 4.6 Escribir property test para detección de stock bajo
    - **Property 16: Stock bajo genera alertas**
    - **Validates: Requirements 6.1**

  - [ ] 4.7 Crear componente ProductCard.vue
    - Recibir props: product, showActions
    - Emitir eventos: edit, delete
    - Mostrar información del producto (nombre, descripción, precio, cantidad)
    - Mostrar badge de alerta si quantity <= minStock
    - Incluir botones de editar/eliminar si showActions es true
    - _Requirements: 5.5, 6.5_

  - [ ] 4.8 Crear componente AlertBadge.vue
    - Recibir prop: count
    - Mostrar badge con número de alertas
    - Aplicar estilos visuales llamativos
    - _Requirements: 6.5_

  - [ ] 4.9 Crear vista InventoryView.vue
    - Mostrar lista de productos usando ProductCard
    - Incluir formulario para agregar nuevo producto
    - Incluir modal/formulario para editar producto
    - Manejar eventos de edición y eliminación
    - Mostrar AlertBadge con conteo de productos con stock bajo
    - Conectar con inventoryStore
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 6.5_

  - [ ]* 4.10 Escribir unit tests para InventoryView
    - Test: agregar producto con datos válidos
    - Test: rechazar producto sin campos requeridos
    - Test: editar producto existente
    - Test: eliminar producto
    - Test: mostrar badge de alerta cuando hay stock bajo
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 6.5_

- [ ] 5. Implementar sistema de notificaciones para alertas
  - [ ] 5.1 Crear composable useNotifications (src/composables/useNotifications.js)
    - Implementar requestNotificationPermission
    - Implementar sendPushNotification usando Notification API
    - Implementar sendEmailNotification (mock o integración real)
    - Manejar errores de permisos
    - _Requirements: 6.2, 6.3, 6.4_

  - [ ] 5.2 Integrar notificaciones en inventoryStore
    - Al detectar stock bajo, llamar a useNotifications
    - Enviar notificación push si hay permisos
    - Enviar email al administrador
    - _Requirements: 6.2, 6.3, 6.4_

  - [ ]* 5.3 Escribir property test para envío de notificaciones
    - **Property 17: Alertas de stock bajo envían notificaciones**
    - **Validates: Requirements 6.2**

  - [ ]* 5.4 Escribir unit tests para notificaciones
    - Test: solicitar permisos de notificación
    - Test: enviar notificación push con permisos
    - Test: manejar rechazo de permisos
    - _Requirements: 6.2, 6.3, 6.4_

- [ ] 6. Checkpoint - Verificar inventario y alertas
  - Asegurar que todos los tests pasen
  - Verificar que se puedan agregar, editar y eliminar productos
  - Verificar que las alertas de stock bajo funcionen
  - Verificar que las notificaciones se envíen correctamente
  - Preguntar al usuario si hay dudas o problemas

- [ ] 7. Implementar salesStore y punto de venta
  - [ ] 7.1 Crear salesStore (src/stores/salesStore.js)
    - Definir state: sales, currentSale, saleTotal
    - Implementar action: addItemToSale
    - Implementar action: removeItemFromSale
    - Implementar action: updateItemQuantity
    - Implementar action: completeSale (con validación de stock y transacción)
    - Implementar action: cancelSale
    - Implementar action: getSalesByDateRange
    - Implementar getters: currentSaleTotal, salesByDay, salesByWeek, salesByMonth, totalSalesAmount
    - Cargar ventas desde localStorage al inicializar
    - Persistir ventas en localStorage
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

  - [ ]* 7.2 Escribir property test para cálculo de total
    - **Property 19: Total de venta se calcula correctamente**
    - **Validates: Requirements 7.2**

  - [ ]* 7.3 Escribir property test para registro de ventas
    - **Property 20: Ventas se registran con todos los datos**
    - **Validates: Requirements 7.3**

  - [ ]* 7.4 Escribir property test para reducción de stock
    - **Property 21: Ventas reducen el stock**
    - **Validates: Requirements 7.4**

  - [ ]* 7.5 Escribir property test para validación de stock
    - **Property 23: Stock insuficiente previene venta**
    - **Validates: Requirements 7.7**

  - [ ] 7.6 Crear componente SaleItem.vue
    - Recibir props: item, editable
    - Emitir eventos: update-quantity, remove
    - Mostrar información del item (nombre, cantidad, precio unitario, subtotal)
    - Incluir controles para editar cantidad si editable es true
    - _Requirements: 7.1, 7.2_

  - [ ] 7.7 Crear vista POSView.vue
    - Mostrar lista de productos disponibles para seleccionar
    - Mostrar carrito actual con SaleItem components
    - Mostrar total de la venta
    - Incluir campo para monto de pago
    - Incluir botón para completar venta
    - Incluir botón para cancelar venta
    - Validar stock antes de agregar items
    - Mostrar mensaje de error si stock insuficiente
    - Generar y mostrar comprobante después de venta exitosa
    - Conectar con salesStore e inventoryStore
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_

  - [ ]* 7.8 Escribir unit tests para POSView
    - Test: agregar item al carrito
    - Test: actualizar cantidad de item
    - Test: remover item del carrito
    - Test: completar venta con pago suficiente
    - Test: rechazar venta con stock insuficiente
    - Test: cancelar venta limpia el carrito
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.7_

- [ ] 8. Implementar movementsStore y registro de movimientos
  - [ ] 8.1 Crear movementsStore (src/stores/movementsStore.js)
    - Definir state: movements
    - Implementar action: addMovement con validación
    - Implementar action: getMovementsByDateRange
    - Implementar action: getMovementsByType
    - Implementar getters: allMovements, totalIncome, totalExpenses, balance, movementsByDate
    - Cargar movimientos desde localStorage al inicializar
    - Persistir movimientos en localStorage
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6_

  - [ ]* 8.2 Escribir property test para registro de movimientos
    - **Property 24: Movimientos se pueden registrar**
    - **Validates: Requirements 8.1, 8.2, 8.4**

  - [ ]* 8.3 Escribir property test para validación de movimientos
    - **Property 25: Movimientos requieren campos obligatorios**
    - **Validates: Requirements 8.3**

  - [ ]* 8.4 Escribir property test para filtros de movimientos
    - **Property 26: Filtros de movimientos funcionan correctamente**
    - **Validates: Requirements 8.5**

  - [ ]* 8.5 Escribir property test para cálculo de balance
    - **Property 27: Balance se calcula correctamente**
    - **Validates: Requirements 8.6**

  - [ ] 8.6 Crear componente MovementRow.vue
    - Recibir prop: movement
    - Mostrar información del movimiento (tipo, monto, descripción, fecha)
    - Aplicar estilos diferentes para ingresos vs egresos
    - _Requirements: 8.4_

  - [ ] 8.7 Crear vista MovementsView.vue
    - Incluir formulario para registrar nuevo movimiento
    - Mostrar historial de movimientos usando MovementRow
    - Incluir filtros por tipo y fecha
    - Mostrar balance total (ingresos - egresos)
    - Conectar con movementsStore
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6_

  - [ ]* 8.8 Escribir unit tests para MovementsView
    - Test: registrar movimiento de ingreso
    - Test: registrar movimiento de egreso
    - Test: filtrar por tipo
    - Test: filtrar por rango de fechas
    - Test: calcular balance correctamente
    - _Requirements: 8.1, 8.2, 8.5, 8.6_

- [ ] 9. Checkpoint - Verificar ventas y movimientos
  - Asegurar que todos los tests pasen
  - Verificar que el POS funcione correctamente
  - Verificar que las ventas reduzcan el stock
  - Verificar que los movimientos se registren y filtren correctamente
  - Preguntar al usuario si hay dudas o problemas

- [ ] 10. Implementar reportsStore y generación de reportes
  - [ ] 10.1 Crear utilidades de exportación (src/utils/exporters.js)
    - Implementar función exportToPDF usando jspdf
    - Implementar función exportToExcel usando xlsx
    - Formatear datos de reporte para cada formato
    - _Requirements: 9.4, 9.5_

  - [ ] 10.2 Crear reportsStore (src/stores/reportsStore.js)
    - Definir state: generatedReports
    - Implementar action: generateReport (obtener datos de salesStore y movementsStore)
    - Implementar action: exportToPDF (usar utilidad de exporters.js)
    - Implementar action: exportToExcel (usar utilidad de exporters.js)
    - Implementar getter: recentReports
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7_

  - [ ]* 10.3 Escribir property test para filtrado de ventas por período
    - **Property 28: Reportes filtran ventas por período correctamente**
    - **Validates: Requirements 9.1, 9.2, 9.3**

  - [ ]* 10.4 Escribir property test para exportación de reportes
    - **Property 29: Reportes se exportan en formatos solicitados**
    - **Validates: Requirements 9.4, 9.5**

  - [ ]* 10.5 Escribir property test para contenido de reportes
    - **Property 30: Reportes contienen información completa**
    - **Validates: Requirements 9.6**

  - [ ] 10.6 Crear vista ReportsView.vue
    - Incluir selector de período (día, semana, mes)
    - Incluir selector de formato (PDF, Excel)
    - Incluir botón para generar reporte
    - Mostrar preview de datos del reporte
    - Descargar archivo al generar reporte
    - Conectar con reportsStore
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7_

  - [ ]* 10.7 Escribir unit tests para ReportsView
    - Test: generar reporte diario
    - Test: generar reporte semanal
    - Test: generar reporte mensual
    - Test: exportar a PDF
    - Test: exportar a Excel
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ] 11. Implementar Dashboard con visualizaciones
  - [ ] 11.1 Crear utilidades de formateo (src/utils/formatters.js)
    - Implementar formatCurrency para mostrar montos
    - Implementar formatDate para mostrar fechas
    - Implementar formatNumber para mostrar cantidades
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [ ] 11.2 Crear componente ChartWidget.vue
    - Recibir props: data, type, title
    - Usar vue-chartjs para renderizar gráficos
    - Soportar tipos: line, bar, pie
    - Aplicar estilos consistentes
    - _Requirements: 4.5_

  - [ ] 11.3 Crear vista DashboardView.vue
    - Mostrar cards con ventas del día, semana y mes
    - Usar formatters para mostrar montos
    - Incluir ChartWidget con gráfico de ventas
    - Conectar con salesStore para obtener datos
    - Actualizar automáticamente cuando cambien las ventas
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

  - [ ]* 11.4 Escribir property test para actualización del dashboard
    - **Property 11: Dashboard se actualiza con cambios en ventas**
    - **Validates: Requirements 4.6**

  - [ ]* 11.5 Escribir unit tests para DashboardView
    - Test: mostrar ventas del día correctamente
    - Test: mostrar ventas de la semana correctamente
    - Test: mostrar ventas del mes correctamente
    - Test: actualizar cuando se registra nueva venta
    - _Requirements: 4.1, 4.2, 4.3, 4.6_

- [ ] 12. Integrar navegación y rutas
  - [ ] 12.1 Actualizar SideBar.vue
    - Agregar enlaces a todos los módulos (Dashboard, Inventario, POS, Movimientos, Reportes)
    - Resaltar módulo activo usando router
    - Mostrar solo cuando usuario está autenticado
    - Incluir botón de logout
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [ ] 12.2 Actualizar router (src/router/index.js)
    - Agregar rutas para todas las vistas
    - Implementar guards de navegación usando useAuth
    - Proteger rutas que requieren autenticación
    - Proteger ruta de registro para solo admins
    - Redirigir a login si no autenticado
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [ ]* 12.3 Escribir property test para navegación
    - **Property 10: Navegación carga vistas correctas**
    - **Validates: Requirements 3.3**

  - [ ]* 12.4 Escribir unit tests para navegación
    - Test: redirigir a login si no autenticado
    - Test: permitir acceso a dashboard si autenticado
    - Test: bloquear registro si no es admin
    - Test: sidebar muestra módulo activo
    - _Requirements: 3.1, 3.2, 3.3_

- [ ] 13. Implementar manejo de errores y transacciones
  - [ ] 13.1 Crear utilidad de manejo de errores (src/utils/errorHandler.js)
    - Implementar clases de error personalizadas (ValidationError, AuthError, BusinessError)
    - Implementar función de logging de errores
    - Implementar función para mostrar errores al usuario
    - _Requirements: 10.5_

  - [ ] 13.2 Implementar manejo de transacciones en salesStore
    - Crear snapshot del estado antes de completar venta
    - Validar todos los datos antes de iniciar cambios
    - Revertir cambios si ocurre error
    - Usar errorHandler para notificar errores
    - _Requirements: 10.4, 10.5_

  - [ ]* 13.3 Escribir property test para integridad transaccional
    - **Property 35: Errores no dejan datos inconsistentes**
    - **Validates: Requirements 10.5**

  - [ ]* 13.4 Escribir unit tests para manejo de errores
    - Test: revertir venta si falla actualización de stock
    - Test: mostrar error apropiado al usuario
    - Test: registrar error en log
    - _Requirements: 10.5_

- [ ] 14. Checkpoint final - Verificar sistema completo
  - Asegurar que todos los tests pasen
  - Verificar flujo completo: login → dashboard → inventario → POS → venta → reportes
  - Verificar que las alertas funcionen
  - Verificar que los reportes se generen correctamente
  - Verificar que el manejo de errores funcione
  - Preguntar al usuario si hay dudas o problemas

- [ ] 15. Optimizaciones y pulido final
  - [ ] 15.1 Implementar lazy loading de rutas
    - Convertir imports de vistas a imports dinámicos
    - Configurar code splitting en vite.config.js
    - _Requirements: Performance_

  - [ ] 15.2 Agregar debouncing a búsquedas y filtros
    - Implementar debounce en filtros de inventario
    - Implementar debounce en filtros de movimientos
    - _Requirements: Performance_

  - [ ] 15.3 Agregar validación de inputs en todos los formularios
    - Usar validators.js en todos los formularios
    - Mostrar mensajes de error claros
    - Prevenir envío de formularios inválidos
    - _Requirements: Todos los módulos con formularios_

  - [ ]* 15.4 Escribir tests de integración end-to-end
    - Test: flujo completo de venta (login → agregar producto → vender → verificar stock)
    - Test: flujo de alertas (reducir stock → verificar alerta → verificar notificación)
    - Test: flujo de reportes (realizar ventas → generar reporte → verificar datos)
    - _Requirements: Integración de todos los módulos_

## Notes

- Las tareas marcadas con `*` son opcionales y pueden omitirse para un MVP más rápido
- Cada tarea referencia los requisitos específicos para trazabilidad
- Los checkpoints aseguran validación incremental
- Los property tests validan propiedades de correctitud universales
- Los unit tests validan ejemplos específicos y casos edge
- El sistema usa localStorage para persistencia (puede migrarse a backend en el futuro)
- Se recomienda ejecutar tests frecuentemente durante el desarrollo
