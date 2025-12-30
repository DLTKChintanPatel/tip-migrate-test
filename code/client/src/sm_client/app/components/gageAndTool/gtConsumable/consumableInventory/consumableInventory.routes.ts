import { Routes } from '@angular/router';

export const ConsumableInventoryRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./consumableInventory.component').then(m => m.ConsumableInventory),
    children: [
      {
        path: '',
        redirectTo: 'consumableinventoryquery',
        pathMatch: 'full'
      },

      // Consumable Inventory Query
      {
        path: 'consumableinventoryquery',
        loadComponent: () => import('./consumableInventoryQuery/consumableInventoryQuery.component').then(m => m.ConsumableInventoryQuery)
      },

      // Consumable Inventory List
      {
        path: 'consumableinventorylist',
        loadComponent: () => import('./consumableInventoryList/consumableInventoryList.component').then(m => m.ConsumableInventoryList)
      },

      // Consumable Inventory Form View
      {
        path: 'consumableinventoryformview',
        loadComponent: () => import('./consumableInventoryFormView/consumableInventoryFormView.component').then(m => m.ConsumableInventoryFormView)
      }
    ]
  }
];
