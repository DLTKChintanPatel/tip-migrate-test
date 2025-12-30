import { Routes } from '@angular/router';

export const ChangeDispositionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./changeDisposition.component').then(m => m.ChangeDisposition),
    children: [
      {
        path: '',
        redirectTo: 'changedispositionquery',
        pathMatch: 'full'
      },
      {
        path: 'changedispositionquery',
        loadComponent: () => import('./changeDispositionQuery/changeDispositionQuery.component').then(m => m.ChangeDispositionQuery)
      },
      {
        path: 'changedispositionlist',
        loadComponent: () => import('./changeDispositionList/changeDispositionList.component').then(m => m.ChangeDispositionList)
      },
      {
        path: 'changedispositionformview',
        loadComponent: () => import('./changeDispositionFormView/changeDispositionFormView.component').then(m => m.ChangeDispositionFormView)
      }
    ]
  }
];
