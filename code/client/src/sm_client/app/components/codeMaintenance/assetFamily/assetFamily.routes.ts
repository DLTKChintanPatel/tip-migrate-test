import { Routes } from '@angular/router';

export const AssetFamilyRoute: Routes = [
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
