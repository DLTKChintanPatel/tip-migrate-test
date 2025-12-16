import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * Consumable Inventory Routes
 *
 * Routing for consumable inventory management including:
 * - Inventory query and search
 * - Inventory listing and browsing
 * - Inventory form view for create/edit
 *
 * Route structure:
 * - Query: Inventory search and query interface (default)
 * - List: Inventory listing view
 * - Form View: Inventory creation and editing
 */
const routes: Routes = [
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

export const ConsumableInventoryRoute = applyUnsavedChangesGuard(routes);
