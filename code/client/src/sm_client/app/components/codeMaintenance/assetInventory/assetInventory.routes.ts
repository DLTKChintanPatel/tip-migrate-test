import { Routes } from '@angular/router';

export const AssetInventoryRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetInventory.component').then(m => m.AssetInventory),
    children: [
      {
        path: '',
        redirectTo: 'assetinventoryquery',
        pathMatch: 'full'
      },
      {
        path: 'assetinventoryquery',
        loadComponent: () => import('./assetInventoryQuery/assetInventoryQuery.component').then(m => m.AssetInventoryQuery)
      },
      {
        path: 'assetinventorylist',
        loadComponent: () => import('./assetInventoryList/assetInventoryList.component').then(m => m.AssetInventoryList)
      }
    ]
  }
];
