import { Routes } from '@angular/router';

export const EnvironmentRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./environment.component').then(m => m.Environment),
    children: [
      {
        path: '',
        redirectTo: 'environmentquery',
        pathMatch: 'full'
      },
      {
        path: 'environmentquery',
        loadComponent: () => import('./environmentQuery/environmentQuery.component').then(m => m.EnvironmentQuery)
      },
      {
        path: 'environmentlist',
        loadComponent: () => import('./environmentList/environmentList.component').then(m => m.EnvironmentList)
      },
      {
        path: 'environmentformview',
        loadComponent: () => import('./environmentFormView/environmentFormView.component').then(m => m.EnvironmentFormView)
      }
    ]
  }
];
