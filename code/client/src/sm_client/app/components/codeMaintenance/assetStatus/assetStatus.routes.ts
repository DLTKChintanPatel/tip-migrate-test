import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Status Screen Routes (Tier 3)
 *
 * Defines routes for the Asset Status screen and its child views.
 * Colocated with the assetStatus component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetStatus.component').then(m => m.AssetStatus),
    children: [
      {
        path: '',
        redirectTo: 'assetstatusquery',
        pathMatch: 'full'
      },
      {
        path: 'assetstatusquery',
        loadComponent: () => import('./assetStatusQuery/assetStatusQuery.component').then(m => m.AssetStatusQuery)
      },
      {
        path: 'assetstatuslist',
        loadComponent: () => import('./assetStatusList/assetStatusList.component').then(m => m.AssetStatusList)
      },
      {
        path: 'assetstatusformview',
        loadComponent: () => import('./assetStatusFormView/assetStatusFormView.component').then(m => m.AssetStatusFormView)
      }
    ]
  }
];

export const AssetStatusRoute = applyUnsavedChangesGuard(routes);
