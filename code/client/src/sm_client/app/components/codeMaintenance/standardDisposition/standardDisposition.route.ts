// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const standardDispositionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./standardDisposition.component').then(m => m.StandardDisposition),
    children: [
      {
        path: '',
        redirectTo: 'standarddispositionquery',
        pathMatch: 'full'
      },
      {
        path: 'standarddispositionquery',
        loadComponent: () => import('./standardDispositionQuery/standardDispositionQuery.component').then(m => m.StandardDispositionQuery)
      },
      {
        path: 'standarddispositionlist',
        loadComponent: () => import('./standardDispositionList/standardDispositionList.component').then(m => m.StandardDispositionList)
      },
      {
        path: 'standarddispositionformview',
        loadComponent: () => import('./standardDispositionFormView/standardDispositionFormView.component').then(m => m.StandardDispositionFormView)
      }
    ]
  }
];
