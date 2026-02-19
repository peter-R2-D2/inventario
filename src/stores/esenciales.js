import { defineStore } from 'pinia'
import { AkDashboard, PhBoldUsersThree, ClNotebook, HeOutlineMoneyBag, AnOutlinedPrinter } from '@kalimahapps/vue-icons';

export const useEsencialesStore = defineStore('esenciales', {
  state: () => ({
    sidebarOptions: [
      {id: 1, title: "Dashboard", icon: AkDashboard, path: "/"},
      {id: 2, title: "Usuarios", icon: PhBoldUsersThree, path: "/"},
      {id: 3, title: "Inventario", icon: ClNotebook, path: "/"},
      {id: 4, title: "Punto de Venta", icon: HeOutlineMoneyBag, path: "/"},
      {id: 5, title: "Reportes", icon: AnOutlinedPrinter, path: "/"}
    ]
  }),
  actions: {

  }
})
