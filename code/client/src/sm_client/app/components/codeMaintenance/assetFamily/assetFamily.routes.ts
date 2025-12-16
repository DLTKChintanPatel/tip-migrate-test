import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Family Screen Routes (Tier 3)
 *
 * Defines routes for the Asset Family screen and its child views.
 * Colocated with the assetFamily component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetFamily.component').then(m => m.AssetFamily),
    children: [
      {
        path: '',
        redirectTo: 'assetfamilyquery',
        pathMatch: 'full'
      },
      {
        path: 'assetfamilyquery',
        loadComponent: () => import('./assetFamilyQuery/assetFamilyQuery.component').then(m => m.AssetFamilyQuery)
      },
      {
        path: 'assetfamilylist',
        loadComponent: () => import('./assetFamilyList/assetFamilyList.component').then(m => m.AssetFamilyList)
      },
      {
        path: 'assetfamilyformview',
        loadComponent: () => import('./assetFamilyFormView/assetFamilyFormView.component').then(m => m.AssetFamilyFormView)
      }
    ]
  }
];

export const AssetFamilyRoute = applyUnsavedChangesGuard(routes);
