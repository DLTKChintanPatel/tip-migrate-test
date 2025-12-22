import { Routes } from '@angular/router';

export const AssetLimitationRoute: Routes = [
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
