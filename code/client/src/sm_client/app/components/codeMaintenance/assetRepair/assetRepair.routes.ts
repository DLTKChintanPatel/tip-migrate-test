import { Routes } from '@angular/router';

export const AssetRepairRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetRepair.component').then(m => m.AssetRepair),
    children: [
      {
        path: '',
        redirectTo: 'assetrepairquery',
        pathMatch: 'full'
      },
      {
        path: 'assetrepairquery',
        loadComponent: () => import('./assetRepairQuery/assetRepairQuery.component').then(m => m.AssetRepairQuery)
      },
      {
        path: 'assetrepairlist',
        loadComponent: () => import('./assetRepairList/assetRepairList.component').then(m => m.AssetRepairList)
      },
      {
        path: 'assetrepairformview',
        loadComponent: () => import('./assetRepairFormView/assetRepairFormView.component').then(m => m.AssetRepairFormView)
      }
    ]
  }
];
