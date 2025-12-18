import { Routes } from '@angular/router';

export const ItemMasterUiConfigRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./itemMasterUiConfig.component').then(m => m.ItemMasterUiConfigComponent),
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        loadComponent: () => import('../../../../../codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.component').then(m => m.ItemMasterQuery)
      },
      {
        path: 'partnumber',
        loadComponent: () => import('../../../../../codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.component').then(m => m.ItemMasterPartNumber)
      }
    ]
  }
];
