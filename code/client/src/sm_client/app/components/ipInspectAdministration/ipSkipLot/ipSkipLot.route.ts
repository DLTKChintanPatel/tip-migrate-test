// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ipSkipLotRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipSkipLot.component').then(m => m.IpSkipLotComponent),
    children: [
      {
        path: '',
        redirectTo: 'ipskiplotquery',
        pathMatch: 'full'
      },
      {
        path: 'ipskiplotquery',
        loadComponent: () => import('./ipSkipLotQuery/ipSkipLotQuery.component').then(m => m.IpSkipLotQuery)
      },
      {
        path: 'ipskiplotlist',
        loadComponent: () => import('./ipSkipLotList/ipSkipLotList.component').then(m => m.IpSkipLotList)
      },
      {
        path: 'ipskiplotformview',
        loadComponent: () => import('./ipSkipLotFormView/ipSkipLotFormView.component').then(m => m.IpSkipLotFormView)
      }
    ]
  }
];
