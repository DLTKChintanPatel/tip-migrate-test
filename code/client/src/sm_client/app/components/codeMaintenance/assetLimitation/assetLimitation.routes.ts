import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Limitation Screen Routes (Tier 3)
 *
 * Defines routes for the Asset Limitation screen and its child views.
 * Colocated with the assetLimitation component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetLimitation.component').then(m => m.AssetLimitation),
    children: [
      {
        path: '',
        redirectTo: 'assetlimitationquery',
        pathMatch: 'full'
      },
      {
        path: 'assetlimitationquery',
        loadComponent: () => import('./assetLimitationQuery/assetLimitationQuery.component').then(m => m.AssetLimitationQuery)
      },
      {
        path: 'assetlimitationlist',
        loadComponent: () => import('./assetLimitationList/assetLimitationList.component').then(m => m.AssetLimitationList)
      },
      {
        path: 'assetlimitationformview',
        loadComponent: () => import('./assetLimitationFormView/assetLimitationFormView.component').then(m => m.AssetLimitationFormView)
      }
    ]
  }
];

export const AssetLimitationRoute = applyUnsavedChangesGuard(routes);
