import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * Consumable Item Routes
 *
 * Routing for consumable item management including:
 * - Item query and search
 * - Item listing and browsing
 * - Item form view for create/edit
 *
 * Route structure:
 * - Query: Item search and query interface (default)
 * - List: Item listing view
 * - Form View: Item creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./consumableItem.component').then(m => m.ConsumableItem),
    children: [
      {
        path: '',
        redirectTo: 'consumableitemquery',
        pathMatch: 'full'
      },

      // Consumable Item Query
      {
        path: 'consumableitemquery',
        loadComponent: () => import('./consumableItemQuery/consumableItemQuery.component').then(m => m.ConsumableItemQuery)
      },

      // Consumable Item List
      {
        path: 'consumableitemlist',
        loadComponent: () => import('./consumableItemList/consumableItemList.component').then(m => m.ConsumableItemList)
      },

      // Consumable Item Form View
      {
        path: 'consumableitemformview',
        loadComponent: () => import('./consumableItemFormView/consumableItemFormView.component').then(m => m.ConsumableItemFormView)
      }
    ]
  }
];

export const ConsumableItemRoute = applyUnsavedChangesGuard(routes);
