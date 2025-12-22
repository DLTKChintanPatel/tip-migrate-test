import { Routes } from '@angular/router';

export const AssetCriticalityCodeRoute: Routes = [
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
