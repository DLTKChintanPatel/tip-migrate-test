import { Routes } from '@angular/router';

export const AssetStatusRoute: Routes = [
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
