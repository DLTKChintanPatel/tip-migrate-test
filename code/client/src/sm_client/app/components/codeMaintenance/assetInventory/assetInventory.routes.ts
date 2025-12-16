import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Inventory Routes
 *
 * Routing for asset inventory management including:
 * - Inventory query and search
 * - Inventory listing
 *
 * Route structure:
 * - Query: Inventory search and query interface (default)
 * - List: Inventory listing view
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetInventory.component').then(m => m.AssetInventory),
    children: [
      {
        path: '',
        redirectTo: 'assetinventoryquery',
        pathMatch: 'full'
      },
      {
        path: 'assetinventoryquery',
        loadComponent: () => import('./assetInventoryQuery/assetInventoryQuery.component').then(m => m.AssetInventoryQuery)
      },
      {
        path: 'assetinventorylist',
        loadComponent: () => import('./assetInventoryList/assetInventoryList.component').then(m => m.AssetInventoryList)
      }
    ]
  }
];

export const AssetInventoryRoute = applyUnsavedChangesGuard(routes);
