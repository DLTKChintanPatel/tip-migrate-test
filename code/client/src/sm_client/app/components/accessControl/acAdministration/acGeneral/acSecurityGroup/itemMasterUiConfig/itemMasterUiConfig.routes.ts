import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

/**
 * Item Master UI Configuration Routes
 *
 * Used within Security Group settings to configure Item Master UI behavior.
 * Reuses components from the main Item Master module in Code Maintenance.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./itemMasterUiConfig.component').then(m => m.ItemMasterUiConfigComponent),
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        loadComponent: () => import('../../../../../codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.component').then(m => m.ItemMasterQuery)
      },
      {
        path: 'partnumber',
        loadComponent: () => import('../../../../../codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.component').then(m => m.ItemMasterPartNumber)
      }
    ]
  }
];

export const ItemMasterUiConfigRoute = applyUnsavedChangesGuard(routes);
