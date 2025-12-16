import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Category Screen Routes (Tier 3)
 *
 * Defines routes for the Asset Category screen and its child views.
 * Colocated with the assetCategory component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetCategory.component').then(m => m.AssetCategory),
    children: [
      {
        path: '',
        redirectTo: 'assetcategoryquery',
        pathMatch: 'full'
      },
      {
        path: 'assetcategoryquery',
        loadComponent: () => import('./assetCategoryQuery/assetCategoryQuery.component').then(m => m.AssetCategoryQuery)
      },
      {
        path: 'assetcategorylist',
        loadComponent: () => import('./assetCategoryList/assetCategoryList.component').then(m => m.AssetCategoryList)
      },
      {
        path: 'assetcategoryformview',
        loadComponent: () => import('./assetCategoryFormView/assetCategoryFormView.component').then(m => m.AssetCategoryFormView)
      }
    ]
  }
];

export const AssetCategoryRoute = applyUnsavedChangesGuard(routes);
