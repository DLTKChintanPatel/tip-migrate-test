import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
