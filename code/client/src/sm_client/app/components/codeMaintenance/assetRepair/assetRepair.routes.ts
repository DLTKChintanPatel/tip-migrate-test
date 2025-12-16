import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Repair Routes
 *
 * Routing for asset repair management including:
 * - Repair query and search
 * - Repair listing
 * - Repair form view for create/edit
 *
 * Route structure:
 * - Query: Repair search and query interface (default)
 * - List: Repair listing view
 * - Form View: Repair creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetRepair.component').then(m => m.AssetRepair),
    children: [
      {
        path: '',
        redirectTo: 'assetrepairquery',
        pathMatch: 'full'
      },
      {
        path: 'assetrepairquery',
        loadComponent: () => import('./assetRepairQuery/assetRepairQuery.component').then(m => m.AssetRepairQuery)
      },
      {
        path: 'assetrepairlist',
        loadComponent: () => import('./assetRepairList/assetRepairList.component').then(m => m.AssetRepairList)
      },
      {
        path: 'assetrepairformview',
        loadComponent: () => import('./assetRepairFormView/assetRepairFormView.component').then(m => m.AssetRepairFormView)
      }
    ]
  }
];

export const AssetRepairRoute = applyUnsavedChangesGuard(routes);
