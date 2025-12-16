import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Criticality Code Screen Routes (Tier 3)
 *
 * Defines routes for the Asset Criticality Code screen and its child views.
 * Colocated with the assetCriticalityCode component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetCriticalityCode.component').then(m => m.AssetCriticalityCode),
    children: [
      {
        path: '',
        redirectTo: 'assetcriticalitycodequery',
        pathMatch: 'full'
      },
      {
        path: 'assetcriticalitycodequery',
        loadComponent: () => import('./assetCriticalityCodeQuery/assetCriticalityCodeQuery.component').then(m => m.AssetCriticalityCodeQuery)
      },
      {
        path: 'assetcriticalitycodelist',
        loadComponent: () => import('./assetCriticalityCodeList/assetCriticalityCodeList.component').then(m => m.AssetCriticalityCodeList)
      },
      {
        path: 'assetcriticalitycodeformview',
        loadComponent: () => import('./assetCriticalityCodeFormView/assetCriticalityCodeFormView.component').then(m => m.AssetCriticalityCodeFormView)
      }
    ]
  }
];

export const AssetCriticalityCodeRoute = applyUnsavedChangesGuard(routes);
