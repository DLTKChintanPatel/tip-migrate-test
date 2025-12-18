import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
