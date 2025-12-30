import { Routes } from '@angular/router';

export const ChangePriorityRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./changePriority.component').then(m => m.ChangePriority),
    children: [
      {
        path: '',
        redirectTo: 'changepriorityquery',
        pathMatch: 'full'
      },
      {
        path: 'changepriorityquery',
        loadComponent: () => import('./changePriorityQuery/changePriorityQuery.component').then(m => m.ChangePriorityQuery)
      },
      {
        path: 'changeprioritylist',
        loadComponent: () => import('./changePriorityList/changePriorityList.component').then(m => m.ChangePriorityList)
      },
      {
        path: 'changepriorityformview',
        loadComponent: () => import('./changePriorityFormView/changePriorityFormView.component').then(m => m.ChangePriorityFormView)
      }
    ]
  }
];
